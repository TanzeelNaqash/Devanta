import { PageLayout } from "@/components/layout/page-layout";
import { Link } from "wouter";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Seo } from "@/components/seo";

export default function Showcase() {
  const helmet = (
    <Seo
      title="Showcase"
      description="A selection of custom websites Devanta has built from scratch for real clients — not templates."
      path="/showcase"
    />
  );
  const projects = [
    {
      id: 1,
      title: "LabourHunt",
      type: "E-commerce & Brand",
      description: "LabourHunt was founded with a passion for creating a platform where skilled workers can showcase their expertise and connect with clients who need quality services. We recognized the challenges faced by both workers seeking opportunities and clients struggling to find reliable professionals.",
      tech: ["React", "Tailwind", "RESTful APIs", "Microservices", "Node.js + Express"],
      color: "bg-[#1E1E1E]", // Placeholder for an actual image
      img: "/labourhunt.png",
      link:"https://labourhunt.vercel.app"
    },
    {
      id: 2,
      title: "Miruverse",
      type: "Entertianment & Streaming Site",
      description: "MiruVerse is a modern streaming platform designed to provide a seamless experience for watching movies, TV shows, and anime. This repository contains the source code for the official MiruVerse web interface.",
      tech: ["Node.js + Express", "Framer Motion", "Streaming-app", "Clerk Authentication"],
      color: "bg-[#0A2540]",
      img: "/miruverse.png",
      link:"https://miruverse.qzz.io"
    },
    {
      id: 3,
      title: "MuseMelody",
      type: "Music App",
      description: "MuseMelody is a music streaming application developed by Devanta. The platform provides access to a wide variety of music and music videos through publicly available YouTube content, allowing users to discover, stream, and enjoy songs across different genres, artists, and regions.",
      tech: ["React", "TailwindCSS", "Third-Party Apis", "Music-app"],
      color: "bg-[#E5E5E5]",
      img:"/musemelody.png",
      link:"https://musemelody.dpdns.org"
    },
    {
      id: 4,
      title: "Rex",
      type: "Social Site",
      description: "REX is a real-time messaging app with direct messages, group chats, audio/video calls, user search, and profile customization. Stay connected with a seamless, responsive UI and instant updates. Now in early access—join us and be part of the journey!",
      tech: ["React", "TypeScript", "Zustand", "Web-rtc"],
      color: "bg-[#111827]",
      img: "/rex.png",
      link:"/"
    }
  ];

  return (
    <PageLayout>
      {helmet}
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="max-w-3xl mb-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Selected Work</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We don't sell these as templates. These are real projects, built from scratch, solving specific problems for our clients. Here is a selection of our recent studio output.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {projects.map((project) => (
            <div key={project.id} className="group flex flex-col gap-6">
              {/* Image Placeholder */}
              <div className={`aspect-video w-full rounded-xl overflow-hidden relative ${project.color} border border-border/50`}>
          <img src={project.img} alt="" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/20 backdrop-blur-sm">
                 <a href={project.link}  target="_blank"
  rel="noopener noreferrer"> <div className="inline-flex h-12 items-center justify-center rounded-full bg-background px-6 text-sm font-medium text-foreground shadow-lg transition-transform scale-95 group-hover:scale-100">
                    View Project Details <ExternalLink className="ml-2 h-4 w-4" />
                  </div></a>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{project.type}</span>
                  <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-muted rounded-full text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 bg-muted/30 rounded-3xl border border-border text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Want to see more?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We have a deep archive of past work across various industries. Contact us to discuss your specific needs and we can share relevant case studies.
          </p>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
            Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
