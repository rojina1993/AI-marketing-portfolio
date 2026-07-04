import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, Bot, BrainCircuit, Rocket, ShieldCheck, Sparkles, Target, TrendingUp, Workflow } from "lucide-react";
import Image from "next/image";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { BlogCard } from "@/components/BlogCard";
import { CTA } from "@/components/CTA";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Motion";
import { ServiceCard } from "@/components/ServiceCard";
import { Badge, Button, Card, Container, Section, SectionHeading } from "@/components/ui";
import { posts } from "@/content/blog";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Marketing Expert & Consultant in Kathmandu",
  description: "Rojina Ghale Digital helps businesses grow faster with AI-powered marketing strategy, automation, SEO, content systems, and consulting.",
});

const trust: [string, LucideIcon][] = [
  ["AI Marketing Expert", BrainCircuit],
  ["Digital Consultant", BadgeCheck],
  ["Strategy", Target],
  ["Automation", Workflow],
  ["Growth", Rocket],
];
const reasons = [
  ["Data Driven", "Decisions shaped by insight, performance signals, and measurable business goals."],
  ["AI Expertise", "Modern tools translated into practical marketing workflows your team can use."],
  ["Personalized Strategy", "No generic playbooks. Every system is built around your market and capacity."],
  ["Business Growth", "Focused on better leads, stronger positioning, and repeatable conversion systems."],
  ["Latest AI Tools", "Practical adoption of current tools without chasing every trend."],
  ["Result Focused", "Clear priorities, implementation support, and optimization after launch."],
];

export default function Home() {
  return (
    <>
      <Section className="grid-glow relative overflow-hidden pb-12 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <Badge>AI Marketing Expert & Consultant</Badge>
              <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Helping Businesses Grow Faster with{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  AI-Powered Marketing
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Rojina Ghale helps founders, consultants, and growing businesses design smarter marketing systems using AI strategy, automation, content, SEO, and conversion-focused workflows.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">
                  Book Consultation <ArrowRight className="ml-2" size={16} />
                </Button>
                <Button href="/services" variant="secondary">
                  View Services
                </Button>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                {[
                  [30, "+", "AI workflows", "from-blue-600 to-cyan-500"],
                  [10, "+", "growth systems", "from-violet-600 to-fuchsia-500"],
                  [24, "h", "response focus", "from-slate-900 to-blue-700"],
                ].map(([value, suffix, label, gradient]) => (
                  <div key={label} className="shine rounded-2xl border border-white/80 bg-white/80 p-4 shadow-lg shadow-blue-950/5 backdrop-blur">
                    <p className={`bg-gradient-to-r ${gradient} bg-clip-text text-2xl font-extrabold text-transparent`}>
                      <AnimatedCounter value={Number(value)} suffix={String(suffix)} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <HeroVisual />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Container>
        <div className="grid gap-3 rounded-3xl border border-blue-100 bg-white/85 p-4 shadow-xl shadow-blue-950/8 backdrop-blur sm:grid-cols-5">
          {trust.map(([item, Icon]) => (
            <div key={String(item)} className="shine flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/70 px-4 py-4 text-sm font-bold text-slate-800">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-blue-600 shadow-sm ring-1 ring-blue-100">
                <Icon size={16} />
              </span>
              {item}
            </div>
          ))}
        </div>
      </Container>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <Reveal>
              <div className="aurora-panel relative aspect-[4/5] overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 shadow-2xl shadow-blue-950/12">
                <div className="relative h-full rounded-3xl border border-white/80 bg-white/35" />
                <div className="absolute inset-x-8 top-8 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg backdrop-blur">
                  <Image src="/22-removebg-preview.png" alt="Rojina Ghale Digital logo" width={260} height={190} className="mx-auto h-28 w-auto object-contain" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/25">
                  <p className="text-sm font-semibold text-blue-200">Rojina Ghale</p>
                  <p className="mt-2 text-3xl font-bold leading-tight">AI marketing that feels clear, human, and commercially useful.</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/10">
                      <Sparkles size={18} className="mb-2 text-blue-200" />
                      Strategy
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/10">
                      <Bot size={18} className="mb-2 text-blue-200" />
                      Automation
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Badge>About</Badge>
              <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">A strategic partner for modern AI-led growth</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Rojina Ghale Digital blends marketing strategy with hands-on AI implementation, helping businesses create practical systems for content, lead generation, automation, and customer engagement.
              </p>
              <Button href="/about" variant="secondary" className="mt-7">
                Read More
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-b from-slate-50 to-white">
        <Container>
          <SectionHeading eyebrow="Services" title="AI marketing services built for business outcomes" text="From strategy to implementation, every service is designed to create clarity, speed, and measurable momentum." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 h-44 -translate-y-1/2 bg-gradient-to-r from-blue-50 via-violet-50 to-cyan-50" />
        <Container>
          <div className="relative">
          <SectionHeading eyebrow="Why Choose Me" title="Strategy, automation, and execution in one focused partnership" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([title, text], index) => {
              const Icon = [TrendingUp, Sparkles, ShieldCheck][index % 3];
              return (
                <Reveal key={title} delay={index * 0.04}>
                  <Card className="h-full hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-bold text-slate-950">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
          </div>
        </Container>
      </Section>

      <Section className="mesh-bg text-white [&_h2]:text-white [&_p]:text-slate-200">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="Trusted by ambitious business owners" text="Placeholder testimonials for the launch version, ready to replace with real client stories." />
          <div className="grid gap-5 md:grid-cols-3">
            {["Rojina helped us understand where AI actually belongs in our marketing instead of adding more tools.", "The automation roadmap was clear, practical, and immediately useful for our small team.", "Our content planning became faster and more strategic after the AI workflow session."].map((quote, index) => (
              <Card key={quote} className="border-white/10 bg-white/5 text-white">
                <p className="text-sm leading-7 text-slate-200">&quot;{quote}&quot;</p>
                <p className="mt-6 font-semibold">Client {index + 1}</p>
                <p className="text-sm text-slate-400">Growth-focused business</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Blog" title="Latest insights on AI marketing and growth" />
          <div className="grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href="/blog" variant="secondary">
              Read More
            </Button>
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
