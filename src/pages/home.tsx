import { PageLayout } from "@/components/layout/page-layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code2, Cpu, Globe, Layout, Smartphone, Zap, CheckCircle2 } from "lucide-react";
import { AnimatedHeroBackground } from "@/components/ui/animated-hero-background";
import { Seo } from "@/components/seo";

export default function Home() {
  return (
    <PageLayout>
      <Seo
        title="Devanta — Custom Web Development Studio"
        description="We build custom websites from scratch for businesses — no bloated templates. Static sites from ₹5,000, professional sites from ₹10,000, custom apps from ₹25,000."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
        <AnimatedHeroBackground />
        <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-border bg-muted/30 px-3 py-1 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Accepting new projects for Q3
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 max-w-4xl text-balance">
            We build websites that <span className="text-muted-foreground italic font-medium">actually</span> work for your business.
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl text-balance leading-relaxed">
            A bespoke development studio crafting fast, custom websites from scratch. No bloated templates. Realistic timelines. Indian market rates.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/showcase" className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / Value Prop */}
      <section className="py-24 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The difference is in the details.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Most agencies buy a $50 template, change the colors, and charge you thousands. We don't do that.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every line of code is written for your specific needs. We focus on performance, accessibility, and conversion, ensuring your site doesn't just look good, but drives real business results.
              </p>
              
              <ul className="space-y-4 pt-4">
                {[
                  "Custom-built from the ground up, tailored to your brand.",
                  "Blazing fast performance that search engines love.",
                  "Clear communication and realistic delivery timelines.",
                  "Honest pricing tailored for realistic business budgets."
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="mr-3 h-6 w-6 text-primary shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex-1 w-full grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="bg-background border border-border p-6 rounded-2xl shadow-sm">
                  <Layout className="h-8 w-8 mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">Bespoke Design</h3>
                  <p className="text-sm text-muted-foreground">Unique interfaces crafted specifically for your brand identity.</p>
                </div>
                <div className="bg-background border border-border p-6 rounded-2xl shadow-sm">
                  <Zap className="h-8 w-8 mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">High Performance</h3>
                  <p className="text-sm text-muted-foreground">Optimized code that loads instantly and passes all Core Web Vitals.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-background border border-border p-6 rounded-2xl shadow-sm">
                  <Smartphone className="h-8 w-8 mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">Responsive First</h3>
                  <p className="text-sm text-muted-foreground">Flawless experience across every device, from mobile to ultra-wide.</p>
                </div>
                <div className="bg-background border border-border p-6 rounded-2xl shadow-sm">
                  <Globe className="h-8 w-8 mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">SEO Optimized</h3>
                  <p className="text-sm text-muted-foreground">Built with semantic HTML and technical SEO best practices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Transparent starting rates.</h2>
            <p className="text-lg text-muted-foreground">
              From a simple brochure site to a full custom platform — three starting points, one honest process. See exactly what's included at each tier.
            </p>
          </div>

          <div className="flex justify-center">
            <Link href="/pricing" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              View Full Pricing <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to build something real?</h2>
          <p className="text-xl text-background/80 mb-10 max-w-2xl mx-auto">
            Stop fighting with page builders and templates. Let's talk about what your business actually needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-md bg-background px-8 text-base font-medium text-foreground shadow transition-colors hover:bg-background/90">
              Start the Conversation
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
