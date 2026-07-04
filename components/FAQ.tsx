"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.question} className="rounded-2xl border border-slate-200 bg-white">
          <button
            className="focus-ring flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-slate-950"
            onClick={() => setOpen(open === index ? -1 : index)}
            aria-expanded={open === index}
          >
            {item.question}
            <ChevronDown size={18} className={`shrink-0 transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index ? <p className="px-5 pb-5 text-sm leading-6 text-slate-600">{item.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
