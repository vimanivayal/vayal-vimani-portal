import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
import { About } from "@/components/About";
import { Service } from "@/components/Service";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vayal Vimani — Precision Drone Spraying for Farmers" },
      {
        name: "description",
        content:
          "Book on-demand agricultural drone spraying. Save water, save chemicals, grow stronger. Trusted by 90% water saved.",
      },
      { property: "og:title", content: "Vayal Vimani — Precision Drone Spraying" },
      {
        property: "og:description",
        content: "Modern drone spraying services for farmers. Book online in minutes.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <Navbar
        onBook={() => setOpen(true)}
        onVendor={() => { window.location.href = "/vendor-onboarding"; }}
      />
      <main>
        <HeroSlider onBook={() => setOpen(true)} />
        <About />
        <Service onBook={() => setOpen(true)} />
      </main>
      <Footer />
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
