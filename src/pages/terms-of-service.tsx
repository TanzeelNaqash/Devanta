import { PageLayout } from "@/components/layout/page-layout";
import { Seo } from "@/components/seo";

export default function TermsOfService() {
  return (
    <PageLayout>
      <Seo
        title="Terms of Service"
        description="The terms governing custom web development engagements with Devanta."
        path="/terms-of-service"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-3xl">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <div className="prose prose-base dark:prose-invert max-w-none text-muted-foreground">
          <p>
            These Terms of Service outline the rules and regulations for engaging Devanta for web development services. By contacting us and initiating a project, you accept these terms.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">1. Engagement & Scope</h2>
          <p>
            Devanta provides custom web development services. The specific scope of work, deliverables, and timeline for your project will be defined in a formal proposal or statement of work (SOW) provided after our initial briefing. We do not sell pre-built templates or "instant" packages.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">2. Pricing & Payment</h2>
          <p>
            The prices listed on our website are starting estimates. Final pricing is determined based on the agreed-upon scope of work in the SOW.
          </p>
          <ul>
            <li>Projects typically require a non-refundable deposit (e.g., 50%) before work begins.</li>
            <li>The remaining balance is due upon project completion and before the final handover or deployment to your live domain.</li>
            <li>All invoices are payable within the terms specified on the invoice.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">3. Timelines & Revisions</h2>
          <p>
            We pride ourselves on realistic timelines. We will provide an estimated delivery schedule based on the project scope.
          </p>
          <ul>
            <li>Timelines depend on timely feedback and provision of assets (text, images, branding) from the client. Delays on the client side will impact the final delivery date.</li>
            <li>Our proposals include a specified number of revision rounds during the design and development phases. Additional revisions outside the agreed scope will be billed at our hourly rate.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">4. Ownership & Intellectual Property</h2>
          <p>
            Upon receipt of full payment, you (the client) own the final deliverables, including the custom code, design assets, and website files created specifically for your project.
          </p>
          <ul>
            <li>We reserve the right to display the completed project in our portfolio and marketing materials unless a specific Non-Disclosure Agreement (NDA) is signed prior to starting work.</li>
            <li>Any third-party assets (e.g., stock photos, premium fonts) are subject to their respective licenses, and you are responsible for maintaining those licenses.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">5. Warranties & Liability</h2>
          <p>
            We warrant that the website will function substantially as described in the SOW upon delivery. 
          </p>
          <ul>
            <li>We offer a specified warranty period (typically 30 days post-launch) to fix any bugs or issues directly related to the code we delivered.</li>
            <li>We are not responsible for issues caused by third-party services, server downtime, or modifications made to the code by the client or other developers after handover.</li>
            <li>Devanta shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use the delivered website.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">6. Termination</h2>
          <p>
            Either party may terminate the project if the other party breaches these terms and fails to cure the breach within a reasonable time. If the client terminates the project without cause after work has commenced, the initial deposit is forfeited, and the client may be billed for any work completed beyond the deposit value.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">7. Contact Information</h2>
          <p>
            For any questions regarding these Terms of Service, please contact:
          </p>
          <ul className="list-none pl-0">
            <li>Email: <a href="mailto:hello@devanta.studio" className="text-foreground hover:text-primary transition-colors">hello@devanta.studio</a></li>
            {/* <li>Phone: <a href="tel:+919876543210" className="text-foreground hover:text-primary transition-colors">+91 98765 43210</a></li> */}
          </ul>
        </div>
      </div>
    </PageLayout>
  );
}
