import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import { Card } from "./ui";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="shine group h-full overflow-hidden hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-950/10">
      <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{post.category}</span>
        <span className="inline-flex items-center gap-1">
          <CalendarDays size={14} /> {post.date}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-bold text-slate-950 transition group-hover:text-blue-700">{post.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} className="focus-ring mt-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-blue-700">
        Read Article <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </Link>
    </Card>
  );
}
