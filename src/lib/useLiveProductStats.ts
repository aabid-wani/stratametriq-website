"use client";

import { useEffect, useState } from "react";
import { StratametriqProduct } from "@/config/products";

const VSCODE_EXTENSION_ID = "StrataMetriq.stratametriq-extension";
const NPM_PACKAGE_NAME = "@stratametriq/id-card-designer";
const NPM_START_YEAR = 2026;
const CACHE_KEY = "stratametriq_live_stats_v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

export interface LiveProductStats {
  vscodeInstalls: string | null;
  vscodeVersion: string | null;
  npmDownloads: string | null;
  npmVersion: string | null;
  totalDownloads: string | null;
}

interface CachedStats extends LiveProductStats {
  timestamp: number;
}

const EMPTY_STATS: LiveProductStats = {
  vscodeInstalls: null,
  vscodeVersion: null,
  npmDownloads: null,
  npmVersion: null,
  totalDownloads: null,
};

let inFlightPromise: Promise<LiveProductStats> | null = null;

async function fetchVsCodeData(): Promise<{ installs: number | null; version: string | null }> {
  try {
    const res = await fetch(
      "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json;api-version=3.0-preview.1",
        },
        body: JSON.stringify({
          filters: [{ criteria: [{ filterType: 7, value: VSCODE_EXTENSION_ID }] }],
          flags: 914,
        }),
      }
    );
    if (!res.ok) return { installs: null, version: null };

    const data = await res.json();
    const ext = data?.results?.[0]?.extensions?.[0];
    const installStat = ext?.statistics?.find(
      (s: { statisticName?: string; value?: number }) => s.statisticName === "install"
    );
    const rawVersion = ext?.versions?.[0]?.version;

    return {
      installs: typeof installStat?.value === "number" ? Math.round(installStat.value) : null,
      version: typeof rawVersion === "string" && rawVersion ? `v${rawVersion}` : null,
    };
  } catch {
    return { installs: null, version: null };
  }
}

async function fetchNpmData(): Promise<{ downloads: number | null; version: string | null }> {
  try {
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const todayIso = now.toISOString().slice(0, 10);

    const ranges: string[] = [];
    for (let y = NPM_START_YEAR; y <= currentYear; y++) {
      const start = `${y}-01-01`;
      const end = y === currentYear ? todayIso : `${y}-12-31`;
      if (start <= end) ranges.push(`${start}:${end}`);
    }

    const [downloadChunks, registryRes] = await Promise.all([
      Promise.all(
        ranges.map(async (range) => {
          const res = await fetch(`https://api.npmjs.org/downloads/point/${range}/${NPM_PACKAGE_NAME}`);
          if (!res.ok) return null;
          const json = await res.json();
          return typeof json?.downloads === "number" ? json.downloads : null;
        })
      ),
      fetch(`https://registry.npmjs.org/${NPM_PACKAGE_NAME}/latest`),
    ]);

    const validChunks = downloadChunks.filter((n): n is number => n !== null);
    const downloads =
      validChunks.length > 0 ? validChunks.reduce((sum, n) => sum + n, 0) : null;

    let version: string | null = null;
    if (registryRes.ok) {
      const regJson = await registryRes.json();
      if (typeof regJson?.version === "string" && regJson.version) {
        version = `v${regJson.version}`;
      }
    }

    return { downloads, version };
  } catch {
    return { downloads: null, version: null };
  }
}

async function fetchAllLiveStats(): Promise<LiveProductStats> {
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedStats;
        if (
          Date.now() - parsed.timestamp < CACHE_TTL_MS &&
          (parsed.vscodeInstalls || parsed.npmDownloads)
        ) {
          return {
            vscodeInstalls: parsed.vscodeInstalls,
            vscodeVersion: parsed.vscodeVersion,
            npmDownloads: parsed.npmDownloads,
            npmVersion: parsed.npmVersion,
            totalDownloads: parsed.totalDownloads,
          };
        }
      }
    } catch {
      // Ignore sessionStorage read errors
    }
  }

  if (!inFlightPromise) {
    inFlightPromise = (async () => {
      const [vscode, npm] = await Promise.all([fetchVsCodeData(), fetchNpmData()]);

      const totalNum =
        vscode.installs !== null || npm.downloads !== null
          ? (vscode.installs ?? 0) + (npm.downloads ?? 0)
          : null;

      const next: LiveProductStats = {
        vscodeInstalls: vscode.installs !== null ? vscode.installs.toLocaleString("en-US") : null,
        vscodeVersion: vscode.version,
        npmDownloads: npm.downloads !== null ? npm.downloads.toLocaleString("en-US") : null,
        npmVersion: npm.version,
        totalDownloads: totalNum !== null ? totalNum.toLocaleString("en-US") : null,
      };

      if (typeof window !== "undefined" && (next.vscodeInstalls || next.npmDownloads)) {
        try {
          window.sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ...next, timestamp: Date.now() })
          );
        } catch {
          // Ignore sessionStorage write errors
        }
      }

      return next;
    })().finally(() => {
      inFlightPromise = null;
    });
  }

  return inFlightPromise;
}

/**
 * Fetches live VS Code Marketplace & NPM registry counts/versions in the browser.
 */
export function useLiveProductStats(): LiveProductStats {
  const [stats, setStats] = useState<LiveProductStats>(EMPTY_STATS);

  useEffect(() => {
    let active = true;
    fetchAllLiveStats().then((result) => {
      if (active && (result.vscodeInstalls || result.npmDownloads || result.vscodeVersion || result.npmVersion)) {
        setStats(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}

/**
 * Resolves display badge and download count, overriding with live Marketplace / NPM data when available.
 */
export function resolveProductStats(
  product: StratametriqProduct,
  liveStats: LiveProductStats
): { badge: string; downloadsCount?: string } {
  if (product.id === "architecture-intelligence") {
    return {
      badge: liveStats.vscodeVersion || product.badge,
      downloadsCount: liveStats.vscodeInstalls || product.downloadsCount,
    };
  }

  if (product.id === "id-card-designer") {
    return {
      badge: liveStats.npmVersion || product.badge,
      downloadsCount: liveStats.npmDownloads || product.downloadsCount,
    };
  }

  return {
    badge: product.badge,
    downloadsCount: product.downloadsCount,
  };
}
