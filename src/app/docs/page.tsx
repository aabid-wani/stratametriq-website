import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Layout, ShieldCheck, ArrowRight, Terminal } from "lucide-react";
import { STRATAMETRIQ_PRODUCTS } from "@/config/products";

export const metadata: Metadata = {
  title: "Documentation Hub | StrataMetriq",
  description:
    "Official guides, API references, and quick-start documentation for StrataMetriq ID Card Designer Studio and Architecture Intelligence.",
};

export default function DocsHubPage() {
  const documentedProducts = STRATAMETRIQ_PRODUCTS.filter((p) => p.id !== "runtime-engine");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Layout":
        return <Layout className="w-6 h-6 text-neon-cyan" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-electric-400" />;
      default:
        return <Terminal className="w-6 h-6 text-electric-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-obsidian py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 transition-colors duration-300">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-electric-50 border border-electric-200 dark:bg-electric-600/20 dark:border-electric-500/30 text-xs font-bold text-electric-600 dark:text-electric-400">
          <BookOpen className="w-3.5 h-3.5" />
          <span>StrataMetriq Documentation</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Product Documentation & Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300">
          Quick-start guides, NPM API references, CLI usage, and security architecture for our active software suites.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {documentedProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-3xl p-8 bg-white dark:bg-obsidian-800/60 border border-slate-200 dark:border-glass hover:border-electric-500/50 shadow-sm dark:shadow-glass transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-obsidian-950 border border-slate-200 dark:border-glass">
                  {getIcon(product.iconName)}
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-electric-50 text-electric-600 border border-electric-200 dark:bg-electric-600/20 dark:text-electric-400 dark:border-electric-500/30">
                  {product.badge}
                </span>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-electric-600 dark:text-electric-400 block mb-1">
                  {product.category}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {product.name}
                </h2>
                <p className="text-sm text-slate-600 dark:text-gray-300 mt-2 leading-relaxed">
                  {product.tagline}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 dark:border-glass flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/products/${product.id}`}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                Overview & Pricing
              </Link>
              <Link
                href={`/products/${product.id}/docs`}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-electric-600 to-electric-500 hover:from-electric-500 hover:to-neon-cyan text-white text-xs font-bold flex items-center space-x-1.5 shadow-glow-blue transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Documentation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
