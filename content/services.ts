import {
  Bot,
  BrainCircuit,
  ChartNoAxesCombined,
  FileText,
  MailCheck,
  Megaphone,
  MessagesSquare,
  MousePointerClick,
  Network,
  Search,
  Sparkles,
} from "lucide-react";

export const services = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    icon: BrainCircuit,
    description: "A practical AI growth roadmap aligned with your market, audience, and revenue goals.",
    benefits: ["Sharper positioning", "Faster campaign planning", "Clear AI adoption priorities"],
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    icon: Network,
    description: "Automated journeys, lead nurturing, and follow-up systems that reduce manual work.",
    benefits: ["Consistent lead follow-up", "Less repetitive work", "Better conversion tracking"],
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    icon: Sparkles,
    description: "Expert guidance to choose, implement, and measure the right AI tools for your business.",
    benefits: ["Confident tool selection", "Team adoption support", "Measurable implementation"],
  },
  {
    slug: "content-strategy",
    title: "Content Strategy",
    icon: FileText,
    description: "AI-assisted content systems for blogs, social media, email, and authority building.",
    benefits: ["Stronger content cadence", "Audience-focused messaging", "Reusable content workflows"],
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    icon: Bot,
    description: "Custom prompt libraries and frameworks for marketing, sales, content, and operations.",
    benefits: ["Better AI outputs", "Reusable templates", "Faster team execution"],
  },
  {
    slug: "chatgpt-training",
    title: "ChatGPT Training",
    icon: MessagesSquare,
    description: "Hands-on training that helps teams use ChatGPT safely, strategically, and effectively.",
    benefits: ["Team confidence", "Practical use cases", "Governed AI workflows"],
  },
  {
    slug: "seo-ai",
    title: "SEO + AI",
    icon: Search,
    description: "Search growth systems powered by AI research, briefs, optimization, and analytics.",
    benefits: ["Smarter keyword strategy", "Optimized content briefs", "Scalable organic growth"],
  },
  {
    slug: "email-marketing-automation",
    title: "Email Marketing Automation",
    icon: MailCheck,
    description: "AI-supported email sequences that nurture leads and increase repeat engagement.",
    benefits: ["Personalized journeys", "Higher retention", "Automated campaign insights"],
  },
  {
    slug: "ai-workflow-design",
    title: "AI Workflow Design",
    icon: ChartNoAxesCombined,
    description: "Operational workflows that connect AI tools, people, and business processes.",
    benefits: ["Cleaner operations", "Documented systems", "Time savings across teams"],
  },
  {
    slug: "lead-generation-systems",
    title: "Lead Generation Systems",
    icon: Megaphone,
    description: "Conversion-focused funnels, offers, and AI-enhanced outreach systems for growth.",
    benefits: ["More qualified leads", "Better funnel visibility", "Repeatable acquisition"],
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    icon: MousePointerClick,
    description: "Facebook and Instagram ad strategy, campaign structure, creative testing, and AI-assisted optimization.",
    benefits: ["Sharper targeting", "Better creative testing", "Clearer ad performance"],
  },
];

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
