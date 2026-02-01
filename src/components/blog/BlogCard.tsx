"use client";

import Link from "next/link";
import { BlogPostMeta } from "@/lib/blog";

interface BlogCardProps {
  post: BlogPostMeta;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="card-glow p-6 h-full flex flex-col cursor-pointer group">
        {/* Thumbnail placeholder */}
        <div className="w-full h-40 bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
          <svg
            className="w-12 h-12 text-primary-accent/50 group-hover:scale-110 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>

        <time className="text-primary-accent text-sm font-medium">{formattedDate}</time>

        <h3 className="text-xl font-semibold text-text-primary mt-2 mb-3 group-hover:text-primary-accent transition-colors">
          {post.title}
        </h3>

        <p className="text-text-secondary text-sm flex-grow">{post.excerpt}</p>

        <div className="mt-4 flex items-center text-primary-accent text-sm font-medium">
          Read more
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </article>
    </Link>
  );
}
