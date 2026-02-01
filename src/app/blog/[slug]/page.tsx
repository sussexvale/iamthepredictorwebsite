import { getPostBySlug, getAllPostSlugs } from "@/lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import ScrollAnimation from "@/components/ScrollAnimation";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | I Am The Predictor`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-accent hover:text-primary-accent/80 transition-colors mb-8"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </ScrollAnimation>

        <ScrollAnimation delay={0.1}>
          <header className="mb-8">
            <time className="text-primary-accent text-sm font-medium">{formattedDate}</time>
            <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4 text-text-primary">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-xl text-text-secondary">{post.excerpt}</p>
            )}
          </header>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:text-text-primary prose-headings:font-bold
              prose-p:text-text-secondary prose-p:leading-relaxed
              prose-a:text-primary-accent prose-a:no-underline hover:prose-a:underline
              prose-strong:text-text-primary
              prose-ul:text-text-secondary prose-ol:text-text-secondary
              prose-li:marker:text-primary-accent
              prose-blockquote:border-primary-accent prose-blockquote:text-text-secondary
              prose-code:text-primary-accent prose-code:bg-background-alt prose-code:px-2 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-background-alt prose-pre:border prose-pre:border-gray-800"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </ScrollAnimation>

        <ScrollAnimation delay={0.3}>
          <div className="mt-12 pt-8 border-t border-gray-800">
            <Link
              href="/blog"
              className="inline-flex items-center text-primary-accent hover:text-primary-accent/80 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to all posts
            </Link>
          </div>
        </ScrollAnimation>
      </article>
    </div>
  );
}
