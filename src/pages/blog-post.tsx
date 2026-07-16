import { PageLayout } from "@/components/layout/page-layout";
import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import NotFound from "@/pages/not-found";
import { Seo } from "@/components/seo";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <PageLayout>
      <Seo title={`${post.title} — Devanta Journal`} description={post.excerpt} path={`/blog/${post.slug}`} type="article" />
      <article className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-3xl">
        <Link href="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Journal
        </Link>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
          <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {post.date}</span>
          <span className="w-1 h-1 rounded-full bg-border"></span>
          <span className="font-medium text-foreground">{post.category}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-10 text-balance">{post.title}</h1>

        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          {post.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-border">
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
            Talk to us about your project
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">More from the journal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="block rounded-2xl border border-border p-6 hover:shadow-md transition-all"
                >
                  <span className="text-xs font-medium text-muted-foreground">{r.category}</span>
                  <h4 className="font-semibold mt-2">{r.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </PageLayout>
  );
}
