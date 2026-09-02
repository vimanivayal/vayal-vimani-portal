import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";

export const Route = createFileRoute("/terms-and-conditions")({
  component: TermsAndConditions,
});

function TermsAndConditions() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onBook={() => setOpen(true)} />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-24 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>
        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none space-y-6">
          <p>
            Welcome to Vayal Vimaani. By accessing our services and website, you agree to the following terms and conditions. Please read them carefully. If you do not agree with any part of these terms, you must not use our services.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By using our platform, you agree to comply with and be bound by these terms. We reserve the right to update or change these terms at any time without notice. Your continued use of the service following any changes indicates your acceptance of the new terms.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Use of Service</h2>
          <p>
            You agree to use our drone fertilization services only for lawful purposes. Any misuse, unauthorized access, or disruption of services is strictly prohibited and may result in termination of your access.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Responsibilities</h2>
          <p>
            Users are responsible for ensuring that all data provided is accurate and up to date. You agree not to share login credentials or use another user's account without permission.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Payment Terms</h2>
          <p>
            All payments for services must be completed in advance. Pricing may vary depending on service type, location, and time. We reserve the right to modify our pricing at any time.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Service Availability</h2>
          <p>
            We strive to maintain uninterrupted service, but cannot guarantee continuous availability. Downtime may occur due to maintenance, updates, or unforeseen technical issues.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Intellectual Property</h2>
          <p>
            All content, including text, graphics, logos, and software, is the property of Vayal Vimaani and protected under applicable laws. You may not use, copy, or distribute our content without prior written permission.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Limitation of Liability</h2>
          <p>
            We are not liable for any indirect, incidental, or consequential damages arising from your use of our services. Our liability in any event shall not exceed the amount paid by you for the service.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">8. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts of Tamil Nadu.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact Us</h2>
          <p>
            If you have any questions regarding these Terms and Conditions, you may contact us at <a href="mailto:vayalvimani@gmail.com" className="text-primary hover:underline">vayalvimani@gmail.com</a>.
          </p>
        </div>
      </main>
      <Footer />
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
