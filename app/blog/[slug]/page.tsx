import { CalendarDays, Link2, Mail, Share2 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { CTA } from "@/components/CTA";
import { Badge, Button, Card, Container, Section } from "@/components/ui";
import { getPost, posts } from "@/content/blog";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const headings = ["The strategic shift", "Build the workflow", "Measure what matters"];

  return (
    <>
      <Section className="pb-10">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Badge>{post.category}</Badge>
            <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><CalendarDays size={16} /> {post.date}</span>
              <span>{post.readingTime}</span>
            </div>
          </div>
        </Container>
      </Section>

      <Container>
        <div className="relative aspect-[16/7] overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-slate-900/10">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </Container>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.3fr_0.7fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Card>
                <h2 className="font-bold text-slate-950">Table of contents</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {headings.map((heading) => (
                    <li key={heading}>
                      <a href={`#${heading.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-blue-700">{heading}</a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-2">
                  {[Share2, Link2, Mail].map((Icon, index) => (
                    <Button key={index} variant="secondary" aria-label="Share article" className="h-10 w-10 p-0">
                      <Icon size={16} />
                    </Button>
                  ))}
                </div>
              </Card>
            </aside>
            <article className="prose max-w-none">
              {headings.map((heading) => (
                <section key={heading} id={heading.toLowerCase().replaceAll(" ", "-")} className="mb-10">
                  <h2 className="text-3xl font-bold text-slate-950">{heading}</h2>
                  <p className="mt-4 text-lg leading-8 text-slate-600">
                    AI marketing works best when it is connected to a clear business objective. Start with the outcome, document the repeatable decisions, then use AI to improve speed, quality, and consistency across the workflow.
                  </p>
                  <p className="mt-4 text-lg leading-8 text-slate-600">
                    The goal is not to replace strategic thinking. The goal is to give teams better inputs, faster execution, and a system they can improve over time.
                  </p>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <h2 className="mb-8 text-center text-3xl font-bold text-slate-950">Related posts</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </Container>
      </Section>
      <CTA />
    </>
  );
}
