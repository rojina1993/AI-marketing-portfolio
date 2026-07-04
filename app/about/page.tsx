import type { LucideIcon } from "lucide-react";
import { Award, BarChart3, Bot, LineChart, Search, Sparkles, Target, Workflow } from "lucide-react";
import { CTA } from "@/components/CTA";
import { Reveal } from "@/components/Motion";
import { Timeline } from "@/components/Timeline";
import { Badge, Button, Card, Container, Section, SectionHeading } from "@/components/ui";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About Rojina Ghale",
  description: "Learn about Rojina Ghale, an AI Marketing Expert and Consultant based in Kathmandu, Nepal.",
  path: "/about",
});

const skills: [string, LucideIcon][] = [
  ["AI Marketing", Sparkles],
  ["SEO", Search],
  ["Automation", Bot],
  ["Prompt Engineering", BarChart3],
  ["Content Strategy", Award],
  ["Analytics", LineChart],
];

export default function AboutPage() {
  return (
    <>
      <Section className="page-shell grid-glow overflow-hidden pb-10">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <Reveal>
              <Badge>About Rojina</Badge>
              <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
                AI marketing expertise with a clear, practical business lens
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                I help businesses in Nepal and beyond use AI to clarify strategy, automate repeatable work, create stronger content systems, and make marketing decisions with more confidence.
              </p>
              <Button href="/contact" className="mt-8">Book Consultation</Button>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="aurora-panel aspect-[4/5] rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 shadow-2xl shadow-blue-950/10">
                <div className="relative grid h-full place-items-center rounded-2xl bg-slate-950 text-center text-white">
                  <div>
                    <p className="text-sm uppercase tracking-wider text-blue-200">Personal Photo</p>
                    <p className="mt-3 text-3xl font-bold">Rojina Ghale</p>
                    <div className="mt-6 grid grid-cols-2 gap-3 px-6 text-left text-sm">
                      <span className="rounded-2xl bg-white/10 p-3"><Target size={18} className="mb-2 text-blue-200" />Strategy</span>
                      <span className="rounded-2xl bg-white/10 p-3"><Workflow size={18} className="mb-2 text-blue-200" />Systems</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-b from-white to-slate-50">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["My Story", "Rojina Ghale Digital was created to help business owners move from AI curiosity to practical growth systems."],
              ["Mission", "Make AI marketing clear, ethical, and useful for businesses that want sustainable growth."],
              ["Vision", "A future where small and growing brands use AI with the same strategic advantage as large teams."],
            ].map(([title, text]) => (
              <Card key={title} className="shine hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8">
                <h2 className="text-xl font-bold text-slate-950">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Values" title="Built on clarity, trust, and measurable progress" />
          <div className="grid gap-5 md:grid-cols-3">
            {["Simple systems", "Human-first AI", "Commercial focus"].map((value) => (
              <Card key={value}>
                <h3 className="font-bold text-slate-950">{value}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Every recommendation should be understandable, useful, and connected to business results.</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Experience" title="A consulting process designed for momentum" />
          <Timeline />
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Skills" title="Specialized in the modern AI marketing stack" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([skill, Icon]) => (
              <Card key={String(skill)} className="flex items-center gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon size={21} />
                </div>
                <p className="font-semibold text-slate-900">{skill}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Certifications" title="Professional development and AI learning" text="Certification placeholders are included for launch and can be replaced with verified credentials." />
          <div className="grid gap-5 md:grid-cols-3">
            {["AI Marketing Strategy", "Prompt Engineering", "Digital Growth Analytics"].map((cert) => (
              <Card key={cert}>
                <Award className="text-blue-600" size={26} />
                <h3 className="mt-4 font-bold text-slate-950">{cert}</h3>
                <p className="mt-2 text-sm text-slate-600">Certification placeholder</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <CTA />
    </>
  );
}
