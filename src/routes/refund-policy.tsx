import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPolicy,
});

function RefundPolicy() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onBook={() => setOpen(true)} />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-24 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none space-y-6">
          <p>
            Thank you for choosing Vayal Vimaani. We strive to provide high-quality services to all our customers. This Refund Policy outlines the terms under which refunds may be issued for services purchased through our platform.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Eligibility for Refunds</h2>
          <p>Refunds may be considered only under the following conditions:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>The service was not delivered as promised due to technical issues or provider errors.</li>
            <li>A cancellation request was made before the service was initiated.</li>
            <li>The request is made within 7 days of payment.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Non-refundable Conditions</h2>
          <p>Refunds will not be issued under the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>The service has been fully completed or used.</li>
            <li>Delays caused by weather or third-party service providers.</li>
            <li>Client provided incorrect or incomplete information at the time of booking.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Refund Process</h2>
          <p>
            To request a refund, please email us at <a href="mailto:vayalvimani@gmail.com" className="text-primary hover:underline">vayalvimani@gmail.com</a> with your order ID and reason for the request. We will review your request and respond within 3–5 business days.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Refund Method</h2>
          <p>
            Approved refunds will be processed to the original payment method within 7–10 business days. Processing times may vary depending on your bank or payment gateway.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Partial Refunds</h2>
          <p>
            In some cases, partial refunds may be issued if a portion of the service was delivered or resources were allocated prior to cancellation.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Cancellation Policy</h2>
          <p>
            You may cancel your service up to 24 hours before the scheduled deployment. Cancellations made after this period may not be eligible for a refund.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contact</h2>
          <p>
            For any refund-related queries, please contact our customer support team at <a href="mailto:vayalvimani@gmail.com" className="text-primary hover:underline">vayalvimani@gmail.com</a>.
          </p>
        </div>
      </main>
      <Footer />
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
