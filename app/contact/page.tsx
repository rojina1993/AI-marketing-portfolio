import { Mail, MapPin, Phone, Sparkles, Target, Workflow } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Badge, Card, Container, Section, SectionHeading } from "@/components/ui";
import { site } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Rojina Ghale",
  description: "Book a consultation with Rojina Ghale Digital for AI marketing strategy, automation, and consulting.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Section className="page-shell grid-glow overflow-hidden pb-10">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Badge>Contact</Badge>
              <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">Book an AI marketing consultation</h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">Share your goals and Rojina will help identify the clearest next steps for AI-powered marketing growth.</p>
            </div>
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-blue-950/20">
              <p className="text-sm font-semibold text-blue-200">What happens next</p>
              <div className="mt-6 grid gap-3">
                {[
                  { label: "Goal review", icon: Target },
                  { label: "AI opportunity map", icon: Sparkles },
                  { label: "Workflow recommendation", icon: Workflow },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 font-semibold ring-1 ring-white/10">
                    <Icon size={20} className="text-blue-200" />
                    {item.label}
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-b from-slate-50 to-white pt-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="border-blue-100 shadow-2xl shadow-blue-950/10">
              <h2 className="mb-6 text-2xl font-bold text-slate-950">Tell me about your business</h2>
              <ContactForm />
            </Card>
            <div className="space-y-5">
              <Card className="shine border-blue-100">
                <h2 className="text-2xl font-bold text-slate-950">Contact Information</h2>
                <div className="mt-6 space-y-5 text-slate-700">
                  <p className="flex gap-3"><Mail className="text-blue-600" size={20} /> <a href={`mailto:${site.email}`}>{site.email}</a></p>
                  <p className="flex gap-3"><Phone className="text-blue-600" size={20} /> <a href={`tel:${site.phone}`}>{site.phone}</a></p>
                  <p className="flex gap-3"><MapPin className="text-blue-600" size={20} /> {site.location}</p>
                </div>
              </Card>
              <Card className="overflow-hidden border-blue-100">
                <h2 className="text-2xl font-bold text-slate-950">Kathmandu, Nepal</h2>
                <div className="mt-5 grid aspect-[16/10] place-items-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 text-sm font-semibold text-blue-700">
                  Kathmandu Consultation Hub
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-950 text-white [&_h2]:text-white [&_p]:text-slate-200">
        <Container>
          <SectionHeading eyebrow="Consultation CTA" title="Ready to find your highest-impact AI marketing opportunities?" text="The best first step is a focused conversation about your business model, current marketing system, and growth goals." />
        </Container>
      </Section>
    </>
  );
}
