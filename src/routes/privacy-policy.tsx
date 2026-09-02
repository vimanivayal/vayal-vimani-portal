import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onBook={() => setOpen(true)} />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-24 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none space-y-6">
          <p>
            At Vayal Vimaani, we value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, store, and disclose your data when you use our services.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Personal details (name, phone number, email address, etc.)</li>
            <li>Farm-related data including location, size, and crop type</li>
            <li>Payment information and transaction history</li>
            <li>Technical data such as IP address, device info, and browser type</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
          <p>The information we collect is used to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, maintain, and improve our services</li>
            <li>Process bookings and payments</li>
            <li>Communicate with users about services, updates, or promotions</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Data Sharing and Disclosure</h2>
          <p>We do not sell your personal data. However, we may share your information with:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Authorized service providers and drone operators</li>
            <li>Government authorities when legally required</li>
            <li>Third-party tools for analytics and payment processing</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Storage and Security</h2>
          <p>
            We implement appropriate security measures to protect your data. While we strive to use commercially acceptable means to safeguard information, no method of transmission or storage is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Cookies and Tracking</h2>
          <p>
            Our website uses cookies to enhance user experience, track usage patterns, and offer relevant content. You may choose to disable cookies through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access and review your personal information</li>
            <li>Request corrections or updates to inaccurate data</li>
            <li>Request deletion of your data (subject to legal exceptions)</li>
            <li>Withdraw consent at any time for non-essential data processing</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Retention of Data</h2>
          <p>
            We retain personal data only as long as necessary for business and legal purposes. Once the data is no longer needed, it is securely deleted or anonymized.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Children's Privacy</h2>
          <p>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect data from children. If we discover that such data has been collected, we will promptly delete it.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with the updated date. We encourage you to review it periodically.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">10. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at: <a href="mailto:vayalvimani@gmail.com" className="text-primary hover:underline">vayalvimani@gmail.com</a>
          </p>
        </div>
      </main>
      <Footer />
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
