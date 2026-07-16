import { PageLayout } from "@/components/layout/page-layout";
import { Link } from "wouter";
import { Seo } from "@/components/seo";

export default function Docs() {
  const helmet = (
    <Seo
      title="Process"
      description="How Devanta works: discovery, architecture, design, development, review, and launch — a consultative process, not a vending machine."
      path="/docs"
    />
  );
  const steps = [
    {
      num: "01",
      title: "Discovery & Briefing",
      desc: "Every project starts with a conversation. We don't ask you to fill out a generic form and send you a checkout link. We get on a call (or exchange detailed emails) to understand your business, your goals, your target audience, and your specific requirements. Based on this, we provide a firm quote and timeline."
    },
    {
      num: "02",
      title: "Architecture & Wireframing",
      desc: "Before we touch any colors or fonts, we plan the structure. We map out the user journey, the information architecture, and create low-fidelity wireframes to ensure the core logic of the site serves your business goals."
    },
    {
      num: "03",
      title: "Visual Design",
      desc: "We establish a visual language—typography, color palette, spacing rules, and component styles—that reflects your brand identity. We present high-fidelity designs for your core pages for approval."
    },
    {
      num: "04",
      title: "Development & Build",
      desc: "This is where we write the code. We build everything from scratch using modern web standards. We focus on semantic HTML, accessible components, and optimized assets to ensure the site performs flawlessly."
    },
    {
      num: "05",
      title: "Review & Refinement",
      desc: "We share a private staging link. You review the fully functional site. We do a round of revisions to polish interactions, fix any copy issues, and ensure everything is perfect across different devices."
    },
    {
      num: "06",
      title: "Launch & Handover",
      desc: "We handle the deployment to your domain. If we've built a CMS, we provide a walkthrough on how to manage your content. You get full ownership of the codebase and assets."
    }
  ];

  return (
    <PageLayout>
      {helmet}
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-4xl">
        <div className="mb-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">How we work.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a consultative studio, not a vending machine. Our process is designed to eliminate surprises and deliver exactly what your business needs.
          </p>
        </div>

        <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {steps.map((step, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-muted text-muted-foreground font-bold text-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                {step.num}
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-border bg-background shadow-sm">
                <h3 className="font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 pt-16 border-t border-border">
          <h2 className="text-2xl font-bold mb-6">What you get</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <li className="p-6 bg-muted/50 rounded-xl">
              <h4 className="font-semibold mb-2">Full Ownership</h4>
              <p className="text-sm text-muted-foreground">You own the code, the assets, and the accounts. No vendor lock-in.</p>
            </li>
            <li className="p-6 bg-muted/50 rounded-xl">
              <h4 className="font-semibold mb-2">Production-Ready Code</h4>
              <p className="text-sm text-muted-foreground">Clean, documented, and modern code that any future developer can understand.</p>
            </li>
            <li className="p-6 bg-muted/50 rounded-xl">
              <h4 className="font-semibold mb-2">Performance Assured</h4>
              <p className="text-sm text-muted-foreground">We test against Core Web Vitals to ensure fast load times and smooth interactions.</p>
            </li>
            <li className="p-6 bg-muted/50 rounded-xl">
              <h4 className="font-semibold mb-2">Ongoing Support Options</h4>
              <p className="text-sm text-muted-foreground">While you own the site, we offer retainers if you need ongoing technical partnership.</p>
            </li>
          </ul>
        </div>
      </div>
    </PageLayout>
  );
}
