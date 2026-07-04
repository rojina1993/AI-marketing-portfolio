import { BookOpen, Flame, Search, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";
import { BlogCard } from "@/components/BlogCard";
import { Badge, Button, Card, Container, Input, Section, SectionHeading } from "@/components/ui";
import { categories, posts } from "@/content/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Marketing Blog",
  description: "Insights about AI marketing, automation, SEO, content strategy, and growth systems from Rojina Ghale Digital.",
  path: "/blog",
});

export default function BlogPage() {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const recent = posts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <Section className="page-shell grid-glow relative overflow-hidden pb-12">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Badge>Blog</Badge>
              <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
                AI marketing insights with sharper ideas and practical moves
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">Practical thinking on strategy, content systems, automation, and AI adoption for modern businesses.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["AI playbooks", "Growth systems", "Better prompts"].map((item) => (
                  <span key={item} className="rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="aurora-panel rounded-[2rem] border border-blue-100 p-6 shadow-2xl shadow-blue-950/10">
              <div className="relative rounded-3xl bg-slate-950 p-6 text-white">
                <div className="flex items-center justify-between">
                  <Sparkles className="text-blue-200" />
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">Live Ideas Board</span>
                </div>
                <div className="mt-8 grid gap-3">
                  {[
                    { label: "Strategy Brief", icon: TrendingUp },
                    { label: "Prompt Stack", icon: Flame },
                    { label: "Content Engine", icon: BookOpen },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                    <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                      <Icon className="text-blue-200" size={20} />
                      <span className="font-semibold">{item.label}</span>
                    </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-b from-slate-50 to-white pt-12">
        <Container>
          <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_0.65fr]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input placeholder="Search articles" className="pl-11" aria-label="Search blog posts" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span key={category} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">
                  {category}
                </span>
              ))}
            </div>
          </div>

          <Card className="shine mb-10 grid gap-8 overflow-hidden border-blue-100 shadow-2xl shadow-blue-950/10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <Badge>Featured Article</Badge>
              <h2 className="mt-4 text-3xl font-bold text-slate-950">{featured.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{featured.excerpt}</p>
              <Button href={`/blog/${featured.slug}`} className="mt-6">Read Featured</Button>
            </div>
          </Card>

          <SectionHeading title="Recent Articles" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recent.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-10 flex items-center justify-center gap-2">
            <Button variant="secondary">1</Button>
            <Button variant="ghost">2</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mesh-bg rounded-3xl p-8 text-center text-white shadow-2xl shadow-slate-950/20">
            <Badge>Newsletter</Badge>
            <h2 className="mt-4 text-3xl font-bold">AI marketing notes for practical operators</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-200">Newsletter placeholder for launch. Connect your email platform when ready.</p>
            <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <Input placeholder="Email address" aria-label="Email address" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
