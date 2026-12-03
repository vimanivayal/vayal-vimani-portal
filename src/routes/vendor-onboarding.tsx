import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { VendorOnboardingModal } from "@/components/VendorOnboardingModal";
import logoImg from "../assets/logo.png";

export const Route = createFileRoute("/vendor-onboarding")({
  head: () => ({
    meta: [
      { title: "Become a Vendor — Vayal Vimani" },
      {
        name: "description",
        content: "Register your agricultural drone fleet with Vayal Vimani.",
      },
    ],
  }),
  component: VendorOnboardingPage,
});

function VendorOnboardingPage() {
  const navigate = useNavigate();

  return (
    <main className="grid min-h-svh bg-background lg:h-svh lg:min-h-0 lg:grid-cols-[30%_70%] lg:grid-rows-1 lg:overflow-hidden">
      <aside className="flex min-h-[30svh] flex-col bg-cream px-4 py-1 sm:px-10 sm:py-6 lg:h-full lg:min-h-0 lg:px-12 lg:py-8">
        <a
          href="/"
          className="inline-flex min-h-9 items-center gap-2 self-start text-xs font-semibold text-primary transition hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:min-h-10 sm:text-sm"
        >
          <span aria-hidden="true">←</span>
          Back to website
        </a>
        <div className="my-auto">
          <img
            src={logoImg}
            alt="Vayal Vimani"
            className="mb-1 h-9 w-auto self-start sm:mb-5 sm:h-16"
          />
          <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-primary sm:text-xs">
            Vayal Vimani Partner Network
          </p>
          <h1 className="mt-1 max-w-md font-display text-base font-extrabold leading-tight text-foreground sm:mt-2 sm:text-3xl lg:text-4xl">
            Take your drone services further.
          </h1>
          <p className="mt-3 hidden max-w-md text-xs leading-relaxed text-muted-foreground sm:block sm:text-sm">
            Join a trusted network helping farmers access precise, reliable crop care.
          </p>
        </div>
      </aside>

      <section
        aria-label="Vendor application form"
        className="min-h-[70svh] bg-[#193a27] lg:h-full lg:min-h-0 lg:overflow-hidden"
      >
        <VendorOnboardingModal open pageMode onClose={() => navigate({ to: "/" })} />
      </section>
    </main>
  );
}
