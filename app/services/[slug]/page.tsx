import { notFound } from "next/navigation";
import { FAQ } from "@/components/FAQ";
import { ServiceCard } from "@/components/ServiceCard";
import { Timeline } from "@/components/Timeline";
import { Badge, Button, Card, Container, Section, SectionHeading } from "@/components/ui";
import { getService, services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <Section className="page-shell grid-glow overflow-hidden pb-10">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <Badge>Service</Badge>
              <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">{service.title}</h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">{service.description}</p>
              <Button href="/contact" className="mt-8">Book Consultation</Button>
            </div>
            <div className="aurora-panel rounded-[2rem] border border-blue-100 p-6 shadow-2xl shadow-blue-950/10">
              <div className="relative grid aspect-square place-items-center rounded-3xl bg-slate-950 text-white">
                <div className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-2xl shadow-blue-600/25">
                  <Icon size={42} />
                </div>
                <p className="absolute bottom-6 text-sm font-semibold text-blue-200">Custom AI growth system</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-b from-slate-50 to-white">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <Card className="shine border-blue-100 shadow-xl shadow-blue-950/5">
              <h2 className="text-2xl font-bold text-slate-950">Overview</h2>
              <p className="mt-4 leading-7 text-slate-600">
                This consulting service helps you turn AI from a vague opportunity into a practical marketing advantage. Together we clarify priorities, build workflows, document the system, and define how success will be measured.
              </p>
            </Card>
            <Card className="shine border-blue-100 shadow-xl shadow-blue-950/5">
              <h2 className="text-2xl font-bold text-slate-950">Pricing</h2>
              <p className="mt-4 leading-7 text-slate-600">Custom pricing based on scope, team size, and implementation needs. Consultation packages and project-based engagements are available.</p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Benefits" title="What this service helps you improve" />
          <div className="grid gap-5 md:grid-cols-3">
            {service.benefits.map((benefit) => (
              <Card key={benefit} className="hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8">
                <h3 className="font-bold text-slate-950">{benefit}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">A focused outcome that creates cleaner execution, better decision-making, and stronger growth momentum.</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Who It Is For" title="Ideal for businesses ready to implement with clarity" />
          <div className="grid gap-5 md:grid-cols-3">
            {["Service businesses seeking better leads", "Founders who want AI without complexity", "Teams that need repeatable marketing workflows"].map((item) => (
              <Card key={item}>
                <h3 className="font-bold text-slate-950">{item}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Best when you want practical execution, not just high-level ideas.</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Process" title="From discovery to optimization" />
          <Timeline />
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Deliverables" title="Clear assets your team can keep using" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {["Strategy roadmap", "AI workflow documentation", "Prompt or automation templates", "Measurement checklist"].map((item) => (
              <Card key={item}>
                <h3 className="font-bold text-slate-950">{item}</h3>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Badge>FAQs</Badge>
              <h2 className="mt-4 text-3xl font-bold text-slate-950">Questions before booking?</h2>
            </div>
            <FAQ
              items={[
                { question: "How long does this service take?", answer: "Most consulting engagements start with a strategy session and can expand into a two to six week implementation sprint depending on scope." },
                { question: "Do I need existing AI tools?", answer: "No. Tool selection can be part of the process, and recommendations are based on your goals and budget." },
                { question: "Can this be customized?", answer: "Yes. Every engagement is tailored around your business model, team capacity, and growth priorities." },
              ]}
            />
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Related Services" title="Build a complete AI marketing system" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
