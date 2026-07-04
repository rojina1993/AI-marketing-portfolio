import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/content/services";
import { HoverLift } from "./Motion";
import { Card } from "./ui";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <HoverLift className="h-full">
      <Card className="shine group relative flex h-full flex-col overflow-hidden hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-950/10">
        <div className="absolute right-0 top-0 h-32 w-24 origin-top translate-x-5 -translate-y-10 rotate-12 bg-gradient-to-b from-blue-200/55 via-violet-100/35 to-transparent blur-lg transition group-hover:rotate-6" />
        <div className="relative mb-5 inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20">
          <Icon size={24} />
        </div>
        <h3 className="relative text-lg font-bold text-slate-950">{service.title}</h3>
        <p className="relative mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
        <Link href={`/services/${service.slug}`} className="focus-ring relative mt-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-blue-700">
          Learn More <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </Card>
    </HoverLift>
  );
}
