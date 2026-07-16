export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "generic-wordpress-themes",
    title: "Why we stopped using generic WordPress themes",
    excerpt:
      "The hidden costs of 'cheap' templates: technical debt, poor performance, and a site that looks like your competitors. Here's why custom builds actually save money in the long run.",
    date: "Oct 12, 2023",
    category: "Engineering",
    content: [
      "Every few months a client comes to us with a WordPress site built on a $49 theme, and every time the story is the same: it looked fine in the demo, but six months in, plugins conflict with each other, page load times creep past five seconds, and no one on the team knows which of the forty bundled features are actually being used.",
      "Generic themes are built to look good in a marketplace screenshot, not to run your business. They ship with code for every possible use case — sliders, mega menus, WooCommerce hooks — most of which sits dead in the page weight your visitors pay for on every load.",
      "When we build from scratch, every line of code exists because your site needs it. That means faster load times, a smaller attack surface for security issues, and a codebase that a future developer (on our team or yours) can actually read and extend without archaeology.",
      "The math genuinely works out in your favor. A cheap template plus the hours spent fighting it over a year often costs more than a clean custom build once — and it converts better the entire time, because a fast, coherent site simply performs better in search and in front of real visitors.",
    ],
  },
  {
    slug: "core-web-vitals-ecommerce",
    title: "Understanding Core Web Vitals for e-commerce",
    excerpt:
      "A milliseconds delay in page load time directly impacts conversion rates. A deep dive into how we optimize our custom storefronts to pass Google's strictest performance metrics.",
    date: "Sep 28, 2023",
    category: "Performance",
    content: [
      "Core Web Vitals — Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift — aren't just a Google ranking checkbox. They're a fairly accurate proxy for 'does this page feel fast and stable to a real human holding a phone on patchy 4G'.",
      "For e-commerce specifically, the data is blunt: every extra 100ms of load time measurably drops conversion rate. A product page that shifts layout while images load doesn't just annoy someone, it makes them tap the wrong button and lose trust in the checkout flow entirely.",
      "On our builds, we treat performance as a design constraint from day one — not a post-launch audit. That means reserving image dimensions before they load, deferring anything below the fold, and shipping only the JavaScript a given page actually needs.",
      "The result is stores that feel instant even on modest connections, which matters most for exactly the customers who are most price-sensitive and most likely to abandon a slow cart.",
    ],
  },
  {
    slug: "typography-scale-foundation",
    title: "Typography scale: the invisible foundation of good design",
    excerpt:
      "How establishing a strict typographic hierarchy early in the design process solves 80% of layout issues before you even start building components.",
    date: "Sep 15, 2023",
    category: "Design",
    content: [
      "Most sites that feel 'off' in a way clients struggle to name have the same root cause: no real type scale. Headings are picked ad hoc, body copy sizes drift between sections, and nothing lines up on a shared rhythm.",
      "Before we touch a single component, we define a small, deliberate scale — usually five to seven sizes with clear roles — and pair it with a type family chosen for legibility at every one of those sizes, not just the hero.",
      "This single decision resolves a surprising number of downstream problems: spacing feels consistent because line-heights are proportional, hierarchy is obvious because size differences are intentional, and new sections slot into the system instead of inventing their own rules.",
      "It's the least visible part of any design, and also the part that determines whether a site feels considered or assembled.",
    ],
  },
  {
    slug: "problem-with-unlimited-revisions",
    title: "The problem with \"unlimited revisions\"",
    excerpt:
      "Why setting clear constraints and milestones during the design phase leads to better final products than an endless cycle of subjective tweaks.",
    date: "Aug 30, 2023",
    category: "Process",
    content: [
      "\"Unlimited revisions\" sounds generous, but in practice it removes the one thing that actually produces good design decisions: a deadline to commit to something and see how it performs.",
      "Without a boundary, feedback tends to drift from 'does this serve the business goal' to endless subjective preference — a slightly different shade of blue, a headline reworded for the fifth time — while the actual structural issues go unexamined.",
      "We structure every engagement around defined milestones: wireframes approved before visual design starts, visual design approved before development starts, a fixed number of structured revision rounds at each stage. It sounds stricter, but it produces sharper decisions and ships faster.",
      "Constraints aren't the enemy of good design — they're usually what makes it possible.",
    ],
  },
  {
    slug: "choosing-a-tech-stack-that-lasts",
    title: "Choosing a tech stack that outlives the trend cycle",
    excerpt:
      "Not every new framework deserves your production site. Here's how we decide what to actually build with, and why boring is often the right answer.",
    date: "Aug 10, 2023",
    category: "Engineering",
    content: [
      "New frameworks and tools show up constantly, and it's tempting to reach for whichever one is trending on social media this month. We don't. A client's website needs to be maintainable in three years, not just impressive in a demo today.",
      "Our default stack — React, modern CSS tooling, and battle-tested hosting — is chosen because it has a deep talent pool, stable long-term support, and predictable behavior under real-world load. That means if you ever need another developer to pick up the project, they won't need to learn an exotic toolchain first.",
      "That said, boring doesn't mean stagnant. We stay current with the ecosystem and adopt genuinely useful advances — better bundlers, faster build tools, improved accessibility primitives — once they've proven stable, not while they're still finding their footing.",
      "The goal is always the same: technology chosen to serve the business for years, not to impress in a single sprint.",
    ],
  },
  {
    slug: "briefing-call-questions-that-matter",
    title: "The briefing call questions that actually matter",
    excerpt:
      "Most discovery calls ask about colors and fonts far too early. Here's what we actually need to know before we can give you a real quote.",
    date: "Jul 22, 2023",
    category: "Process",
    content: [
      "It's tempting to open a first call by asking about color palettes and inspiration sites. We do the opposite — we start with the business, because everything downstream depends on getting that right.",
      "We want to know who's actually going to land on this site, what they're trying to do when they arrive, and what a 'successful visit' looks like for your business — a call booked, a form filled, a purchase completed.",
      "We also ask about constraints most people forget to mention upfront: who's going to update the content after launch, whether there's an existing brand system to respect, and what tools or platforms the rest of your business already runs on.",
      "Answering these honestly is what lets us give a firm quote and a realistic timeline in the very first conversation, instead of a vague estimate that changes three times before we start.",
    ],
  },
];
