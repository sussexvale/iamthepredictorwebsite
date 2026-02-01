import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";
import ScrollAnimation from "@/components/ScrollAnimation";

export const metadata = {
  title: "Blog | I Am The Predictor",
  description: "Read the latest sports analysis, predictions breakdowns, and betting insights from I Am The Predictor.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Deep dives into sports analytics, prediction breakdowns, and insights from the world of data-driven betting.
            </p>
          </div>
        </ScrollAnimation>

        {posts.length === 0 ? (
          <ScrollAnimation>
            <div className="text-center py-16">
              <p className="text-text-secondary text-lg">No posts yet. Check back soon!</p>
            </div>
          </ScrollAnimation>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <ScrollAnimation key={post.slug} delay={index * 0.1}>
                <BlogCard post={post} />
              </ScrollAnimation>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
