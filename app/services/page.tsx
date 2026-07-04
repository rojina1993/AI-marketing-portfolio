import { CTA } from "@/components/CTA";
import { Reveal } from "@/components/Motion";
import { ServiceCard } from "@/components/ServiceCard";
import { Badge, Container, Section, SectionHeading } from "@/components/ui";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Marketing Services",
  description: "Explore AI marketing strategy, automation, consulting, SEO, content strategy, ChatGPT training, workflow design, and lead generation services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section className="page-shell grid-glow overflow-hidden pb-10">
        <Container>
          <Reveal className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <Badge>Services</Badge>
              <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
                AI marketing systems for strategy, execution, and scale
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Choose focused consulting support or combine services into a complete AI-powered marketing engine.
              </p>
            </div>
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-blue-950/20">
              <p className="text-sm font-semibold text-blue-200">Growth Command Center</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {["Meta Ads", "SEO + AI", "Automation", "Content"].map((item) => (
                  <div key={item} className="rounded-2xl bg-white/10 p-4 font-semibold ring-1 ring-white/10">{item}</div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section className="bg-gradient-to-b from-slate-50 to-white pt-12">
        <Container>
          <SectionHeading title="Explore Services" text="Each offer is practical, implementation-focused, and designed to improve speed, quality, and conversion." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>
      <CTA />
    </>
  );
}
