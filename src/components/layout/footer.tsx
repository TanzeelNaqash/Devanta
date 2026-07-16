import { Link } from "wouter";
import { LogoMark } from "@/components/logo-mark";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-muted/20">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 inline-flex">
              <LogoMark className="h-7 w-7" />
              <span className="font-semibold tracking-tight">Devanta</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              A highly specialized web development studio crafting bespoke, production-ready websites for modern businesses.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">Studio</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="/showcase" className="hover:text-foreground transition-colors">Showcase</Link></li>
              <li><Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
              <li><Link href="/docs" className="hover:text-foreground transition-colors">Process</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">Journal</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="mailto:hellodevanta.studio@gmail.com" className="hover:text-foreground transition-colors">
                  hello@devanta.studio
                </a>
              </li>
              {/* <li>
                <a href="tel:+919876543210" className="hover:text-foreground transition-colors">
                  +91 98765 43210
                </a>
              </li> */}
              <li className="pt-2">
                <Link href="/contact" className="font-medium text-foreground hover:underline decoration-muted-foreground underline-offset-4">
                  Start a project &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Devanta Studio. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Based in India.</span>
            <span>Delivering Worldwide.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};