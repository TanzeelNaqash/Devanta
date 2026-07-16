import { PageLayout } from "@/components/layout/page-layout";
import { Mail, Phone, MapPin, Twitter, Instagram, Github, Linkedin, TwitterIcon, Share2, Copy, Check } from "lucide-react";
import { Seo } from "@/components/seo";
import { useState } from "react";




export default function Contact() {

  const [copied, setCopied] = useState(false);


  const XIcon: React.FC<{ size?: number; color?: string }> = ({ 
    size = 24, 
    color = "currentColor" 
  }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill={color}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  const copyEmail = async () => {
    await navigator.clipboard.writeText("hello@devanta.studio");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageLayout>
      <Seo
        title="Contact"
        description="Reach Devanta by email or phone to start your custom website project. We prefer direct conversation over impersonal forms."
        path="/contact"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-4xl">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Start a project.</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We prefer direct communication over impersonal forms. Reach out via email or phone to discuss your project, and we'll get back to you within 24 hours to schedule a briefing call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-12">
          {/* Email */}
          <div className="group w-fit bg-muted/30 p-8 rounded-3xl border border-border transition-all hover:bg-muted/50">
  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
    <Mail className="h-5 w-5 text-foreground" />
  </div>

  <h3 className="text-lg font-medium text-muted-foreground mb-2">
    Email us
  </h3>

  <div className="flex items-center justify-between mt-2">
    <a
      href="mailto:hellodevanta.studio@gmail.com"
      className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground hover:text-primary transition-colors truncate"
    >
      hello@devanta.studio
    </a>

    <button
      onClick={copyEmail}
      aria-label="Copy email"
      className=" h-8 w-8  rounded-full  bg-transparent flex items-center justify-center hover:bg-transparent hover:text-primary transition-all"
    >
      {copied ? (
        <Check size={14} className="text-green-500" />
      ) : (
        <Copy size={14} />
      )}
    </button>
  </div>

  <p className="text-sm text-muted-foreground mt-4">
    Best for project inquiries, sending briefs, and detailed questions.
  </p>
</div>

          {/* Phone */}
          <div className="group bg-muted/30 p-8 rounded-3xl border border-border transition-all hover:bg-muted/50">
  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
    <Share2 className="h-5 w-5 text-foreground" />
  </div>

  <h3 className="text-lg font-medium text-muted-foreground mb-2">
    Connect with us
  </h3>

  <p className="text-2xl md:text-3xl font-bold text-foreground">
    Follow Devanta
  </p>

  <div className="flex gap-3 mt-6 flex-wrap">
    <a
      href="https://linkedin.com/company/devanta"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all"
    >
      <Linkedin size={20} />
    </a>

    <a
      href="https://github.com/devanta"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all"
    >
      <Github size={20} />
    </a>

    <a
      href="https://instagram.com/devanta"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all"
    >
      <Instagram size={20} />
    </a>

    <a
      href="https://x.com/devanta"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="X"
      className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all"
    >
      <XIcon size={20} />
    </a>
  </div>

  <p className="text-sm text-muted-foreground mt-4">
    Follow us for product updates, project showcases, launch announcements, and industry insights.
  </p>
</div>        </div>

        <div className="mt-16 p-8 rounded-3xl border border-border flex flex-col md:flex-row items-start md:items-center gap-6 bg-background">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
            <MapPin className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-foreground mb-1">Location</h3>
            <p className="text-muted-foreground">
              We are based in India but work with clients globally. All our meetings are conducted via Google Meet or Zoom.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
