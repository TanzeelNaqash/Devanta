import { PageLayout } from "@/components/layout/page-layout";
import { Seo } from "@/components/seo";

export default function PrivacyPolicy() {
  return (
    <PageLayout>
      <Seo
        title="Privacy Policy"
        description="How Devanta collects, uses, and protects your information."
        path="/privacy-policy"
      />
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 max-w-3xl">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <div className="prose prose-base dark:prose-invert max-w-none text-muted-foreground">
          <p>
            At Devanta, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your personal information when you visit our website or engage with our services.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">1. Information We Collect</h2>
          <p>
            We only collect information that is necessary to provide our services and communicate with you effectively.
          </p>
          <ul>
            <li><strong>Contact Information:</strong> When you email or call us, we collect your name, email address, phone number, and any other information you choose to provide.</li>
            <li><strong>Project Details:</strong> Information related to your business and project requirements shared during briefing calls or emails.</li>
            <li><strong>Website Usage Data:</strong> We may use basic analytics tools to understand how visitors interact with our site (e.g., pages visited, time on site). This data is anonymized and does not identify individuals.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect strictly for business purposes:
          </p>
          <ul>
            <li>To respond to your inquiries and provide quotes.</li>
            <li>To manage and deliver the web development services you engage us for.</li>
            <li>To send administrative information, such as invoices or project updates.</li>
            <li>To improve our website and services based on aggregate usage data.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">3. Data Sharing and Disclosure</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
          </p>
          <ul>
            <li><strong>Service Providers:</strong> We may use third-party tools (like project management software or invoicing platforms) that require access to your data to function. These providers are bound by strict confidentiality agreements.</li>
            <li><strong>Legal Requirements:</strong> We may disclose information if required to do so by law or in response to valid requests by public authorities.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">4. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your personal information from unauthorized access, alteration, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">5. Your Rights</h2>
          <p>
            You have the right to request access to the personal information we hold about you, to ask for corrections, or to request deletion of your data. To exercise these rights, please contact us at hello@devanta.studio.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">6. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us:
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
