import { ArrowRight } from "lucide-react";
import { Button, Container, Section } from "./ui";

export function CTA() {
  return (
    <Section className="py-12">
      <Container>
        <div className="mesh-bg relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white shadow-2xl shadow-slate-950/20 sm:px-10">
          <div className="absolute inset-0 grid-glow opacity-30" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">Consultation</p>
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-5xl">Let&apos;s Grow Your Business with AI</h2>
            <p className="mt-5 text-base leading-7 text-slate-200">
              Get a focused strategy session to uncover the fastest opportunities for AI-powered marketing growth.
            </p>
            <Button href="/contact" className="mt-8">
              Book Consultation <ArrowRight className="ml-2" size={16} />
            </Button>
            <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {["Strategy sprint", "Automation map", "Growth roadmap"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-blue-50 backdrop-blur">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
