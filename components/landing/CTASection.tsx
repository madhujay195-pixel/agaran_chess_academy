import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section id="cta" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/40 via-gray-900 to-gray-900"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-emerald-600/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-emerald-600/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to elevate your game?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-gray-400">
              Join Agaran Chess Academy today and start your journey toward
              smarter training, deeper thinking, and better play.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="#" size="lg" className="min-w-[200px]">
                Get Started Free
              </Button>
              <Button
                href="#features"
                variant="ghost"
                size="lg"
                className="min-w-[200px] text-gray-300 hover:bg-white/10 hover:text-white"
              >
                View Features
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
