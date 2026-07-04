"use client";

import { motion } from "framer-motion";
import { BarChart3, FileText, Megaphone, Search, Sparkles, Workflow } from "lucide-react";

export function HeroVisual() {
  const nodes = [
    { label: "Strategy", icon: Sparkles, className: "left-[6%] top-[18%]" },
    { label: "SEO", icon: Search, className: "right-[8%] top-[16%]" },
    { label: "Meta Ads", icon: Megaphone, className: "right-[2%] bottom-[22%]" },
    { label: "Content", icon: FileText, className: "left-[11%] bottom-[16%]" },
    { label: "Automation", icon: Workflow, className: "left-[37%] top-[76%]" },
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-visible rounded-[2rem] bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 shadow-2xl shadow-blue-950/10">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute inset-12 rounded-full border border-blue-200/90"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
        className="absolute inset-24 rounded-full border border-violet-200/90"
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 560 560" aria-hidden="true">
        <path d="M280 280 L102 132 M280 280 L438 120 M280 280 L484 376 M280 280 L136 438 M280 280 L280 426" stroke="url(#line)" strokeWidth="3" strokeDasharray="8 12" fill="none" strokeLinecap="round" />
        <defs>
          <linearGradient id="line" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] bg-slate-950 p-4 text-center text-base font-bold leading-tight text-white shadow-2xl shadow-slate-900/25">
        AI Marketing Growth Hub
      </div>
      <div className="absolute left-[52%] top-[48%] hidden -translate-y-1/2 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <BarChart3 size={18} className="text-blue-600" /> Analytics
        </div>
      </div>
      {nodes.map((node, index) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.label}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute flex min-h-20 w-28 items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3 text-sm font-bold text-slate-800 shadow-xl shadow-slate-900/10 backdrop-blur ${node.className}`}
          >
            <Icon size={18} className="shrink-0 text-blue-600" />
            <span>{node.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
