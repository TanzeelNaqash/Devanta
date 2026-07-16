import { PageLayout } from "@/components/layout/page-layout";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Seo } from "@/components/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const tiers = [
  {
    name: "Static & Brochure",
    price: "5,000",
    tagline: "Perfect for portfolios, landing pages, and small local businesses.",
    features: [
      "Custom 1-3 page design, built from scratch",
      "Fully mobile responsive",
      "Basic on-page SEO setup",
      "Contact details & map/location embed",
      "Fast, lightweight delivery",
    ],
    highlight: false,
  },
  {
    name: "Professional Business",
    price: "10,000",
    tagline: "For growing businesses needing content management and multiple pages.",
    features: [
      "CMS integration — manage your own content",
      "5-8 custom pages",
      "Advanced SEO & analytics setup",
      "Basic third-party integrations (forms, maps, booking widgets)",
      "Blog / journal section",
    ],
    highlight: true,
  },
  {
    name: "Custom App / E-commerce",
    price: "25,000",
    tagline: "Bespoke platforms, online stores, and complex web applications.",
    features: [
      "Full-stack development",
      "Custom database & backend logic",
      "Payment gateways & shipping/inventory logic",
      "User accounts, dashboards, or admin panels",
      "Bespoke animations & interactions",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Are these final prices?",
    a: "No — they're honest starting points. Every business has different needs, so we scope your specific project during the briefing call and send a firm, itemized quote and timeline before any work begins. There are no surprise line items after that.",
  },
  {
    q: "How does payment work?",
    a: "Typically 50% upfront to begin work and 50% on delivery, before final handover. For larger custom builds, we can split this into milestone-based payments so you're never paying for work that hasn't been delivered.",
  },
  {
    q: "What affects the final price within a tier?",
    a: "Number of pages, custom functionality, content volume, integrations (payments, booking, CRMs), and how much design exploration is needed. We'll always flag anything that pushes a project toward the next tier before it happens.",
  },
  {
    q: "Do you offer ongoing maintenance?",
    a: "Yes. After launch, you own the codebase outright — no lock-in. If you'd like us to continue handling updates, hosting, or new features, we offer simple monthly retainers scoped to your needs.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends entirely on scope — a brochure site can take a couple of weeks, while a custom platform can take a couple of months. We agree on a realistic timeline during the briefing call, before any commitment.",
  },
];

export default function Pricing() {
  return (
    <PageLayout>
      <Seo
        title="Pricing"
        description="Honest starting rates for custom-built websites: static & brochure sites from ₹5,000, professional business sites from ₹10,000, and custom apps or e-commerce from ₹25,000."
        path="/pricing"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Honest pricing, no packages.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We don't sell templates off a shelf. These are starting rates for work we build for you, from scratch — final pricing and delivery timelines are confirmed together, after we understand your project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={
                tier.highlight
                  ? "flex flex-col rounded-3xl border-2 border-primary bg-background p-8 shadow-md relative"
                  : "flex flex-col rounded-3xl border border-border bg-background p-8 shadow-sm transition-all hover:shadow-md"
              }
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most Common
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground min-h-[40px]">{tier.tagline}</p>
              </div>
              <div className="mb-6 flex items-baseline tracking-tight">
                <span className="text-sm mr-2 font-medium text-muted-foreground">Starting around</span>
              </div>
              <div className="mb-6 text-4xl font-bold tracking-tight">
                <span className="text-2xl font-normal text-muted-foreground mr-1">₹</span>
                {tier.price}
              </div>
              <ul className="mb-8 space-y-3 flex-1 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start">
                    <CheckCircle2 className="mr-3 h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={
                  tier.highlight
                    ? "inline-flex w-full h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    : "inline-flex w-full h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                }
              >
                Discuss Project
              </Link>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8 text-center">Pricing questions.</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`}>
                <AccordionTrigger className="text-base">{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-20 text-center">
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
            Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
