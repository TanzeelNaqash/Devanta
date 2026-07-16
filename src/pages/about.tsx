import { PageLayout } from "@/components/layout/page-layout";
import { Link } from "wouter";
import { Seo } from "@/components/seo";

export default function About() {
  return (
    <PageLayout>
      <Seo
        title="About"
        description="Devanta is a specialized web development studio based in India, building hand-coded, agency-grade websites at realistic rates."
        path="/about"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-4xl">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Built different.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Devanta is a specialized web development studio based in India. We exist to build high-craft digital experiences for businesses that care about quality.
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-muted-foreground">
          <p>
            The web development industry is broken. On one end, you have cheap freelancers reselling bloated WordPress templates that break every time a plugin updates. On the other end, you have massive agencies charging exorbitant fees for basic sites simply because they have a fancy office.
          </p>
          <p>
            We started Devanta to sit in the middle: <strong>agency-grade quality at realistic rates.</strong>
          </p>
          <p>
            We don't use page builders. We don't buy templates and change the colors. Every site we build is hand-coded from scratch using modern frameworks (React, Next.js, Astro) to ensure it is incredibly fast, perfectly tailored, and easy to maintain.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Our Principles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">Craft over volume</h3>
              <p className="text-base m-0">We take on fewer projects so we can obsess over the details of each one. We'd rather build 10 exceptional sites a year than 100 mediocre ones.</p>
            </div>
            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">Honest communication</h3>
              <p className="text-base m-0">No jargon, no hidden fees, no fake deadlines. We tell you what things cost, how long they will take, and why we are making specific technical decisions.</p>
            </div>
            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">Performance is design</h3>
              <p className="text-base m-0">A beautiful site that takes 5 seconds to load is a bad site. We consider technical performance to be a core pillar of the user experience.</p>
            </div>
            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-3">Long-term thinking</h3>
              <p className="text-base m-0">We build sites on architecture that will last for years, not months. No vendor lock-in, clean code, and standard technologies.</p>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-16 border-t border-border">
          <div className="bg-foreground text-background p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Let's build something great.</h2>
            <p className="text-background/80 mb-8 max-w-xl mx-auto">
              We are currently accepting new projects. Reach out and let's discuss how we can help your business.
            </p>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-background px-8 text-sm font-medium text-foreground shadow transition-colors hover:bg-background/90">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
