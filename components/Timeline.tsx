export function Timeline() {
  const items = [
    ["Discovery", "Audit goals, audience, current channels, and bottlenecks."],
    ["Strategy", "Create an AI marketing roadmap with clear priorities and measurement."],
    ["Build", "Design workflows, prompts, automations, content systems, and campaigns."],
    ["Optimize", "Review performance data and refine the system for compounding growth."],
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {items.map(([title, text], index) => (
        <div key={title} className="shine relative overflow-hidden rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-lg shadow-blue-950/5 transition hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-violet-600" />
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20">{index + 1}</div>
          <h3 className="font-bold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
        </div>
      ))}
    </div>
  );
}
