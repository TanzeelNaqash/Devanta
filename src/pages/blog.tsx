import { PageLayout } from "@/components/layout/page-layout";
import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { Seo } from "@/components/seo";

export default function Blog() {
  return (
    <PageLayout>
      <Seo
        title="Journal"
        description="Notes on web development, design systems, and building digital products that last, from the Devanta studio."
        path="/blog"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-4xl">
        <div className="mb-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Journal</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Thoughts on web development, design systems, and building digital products that last.
          </p>
        </div>

        <div className="space-y-12">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group relative flex flex-col items-start justify-between border-b border-border pb-12">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {post.date}</span>
                <span className="w-1 h-1 rounded-full bg-border"></span>
                <span className="font-medium text-foreground">{post.category}</span>
              </div>

              <Link href={`/blog/${post.slug}`} className="group relative">
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </Link>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-sm font-medium text-primary cursor-pointer hover:underline underline-offset-4"
              >
                Read Article <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
