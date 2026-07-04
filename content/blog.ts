export const categories = ["AI Marketing", "Automation", "SEO", "Content", "Strategy"];

export const posts = [
  {
    slug: "ai-marketing-roadmap-for-small-businesses",
    title: "How to Build an AI Marketing Roadmap for a Growing Business",
    excerpt: "A practical way to prioritize AI marketing opportunities without overwhelming your team.",
    category: "AI Marketing",
    date: "2026-06-12",
    readingTime: "6 min read",
    image: "/blog/ai-marketing-roadmap.png",
    featured: true,
  },
  {
    slug: "chatgpt-prompts-for-content-systems",
    title: "ChatGPT Prompts That Turn Content Ideas into Repeatable Systems",
    excerpt: "Move from random prompts to reusable workflows for blogs, captions, emails, and offers.",
    category: "Content",
    date: "2026-05-28",
    readingTime: "5 min read",
    image: "/blog/chatgpt-prompts-systems.png",
    featured: false,
  },
  {
    slug: "marketing-automation-mistakes",
    title: "Five Marketing Automation Mistakes That Quietly Cost Leads",
    excerpt: "The hidden issues that make automation feel busy but fail to create momentum.",
    category: "Automation",
    date: "2026-05-09",
    readingTime: "7 min read",
    image: "/blog/marketing-automation-mistakes.png",
    featured: false,
  },
  {
    slug: "ai-seo-content-briefs",
    title: "Using AI to Create SEO Briefs That Writers Actually Want to Use",
    excerpt: "A simple briefing framework for search intent, structure, evidence, and conversion.",
    category: "SEO",
    date: "2026-04-21",
    readingTime: "4 min read",
    image: "/blog/ai-seo-content-briefs.png",
    featured: false,
  },
  {
    slug: "consultant-ai-tech-stack",
    title: "The Lean AI Tech Stack for Consultants and Service Businesses",
    excerpt: "A high-impact stack for research, content, CRM, email, and reporting without tool overload.",
    category: "Strategy",
    date: "2026-04-02",
    readingTime: "6 min read",
    image: "/blog/consultant-ai-tech-stack.png",
    featured: false,
  },
];

export type BlogPost = (typeof posts)[number];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
