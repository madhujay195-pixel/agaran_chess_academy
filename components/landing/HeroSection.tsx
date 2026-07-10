import { Button } from "@/components/ui/Button";

const taglines = ["Train Smarter.", "Think Deeper.", "Play Better."];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 size-96 rounded-full bg-emerald-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            Premium chess training platform
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl sm:leading-tight">
            Agaran Chess Academy
          </h1>

          <div className="mt-8 space-y-1">
            {taglines.map((line) => (
              <p
                key={line}
                className="text-xl font-medium text-gray-600 sm:text-2xl"
              >
                {line}
              </p>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-gray-500">
            Elevate your game with structured training, intelligent coaching,
            and analytics built for serious players who want to improve faster.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#cta" size="lg">
              Start Training Free
            </Button>
            <Button href="#features" variant="secondary" size="lg">
              Explore Features
            </Button>
          </div>
        </div>

        <div
          className="mx-auto mt-16 grid max-w-4xl grid-cols-4 gap-2 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl shadow-gray-200/50 sm:gap-3 sm:p-6"
          aria-hidden="true"
        >
          {Array.from({ length: 64 }).map((_, index) => {
            const row = Math.floor(index / 8);
            const col = index % 8;
            const isLight = (row + col) % 2 === 0;

            return (
              <div
                key={index}
                className={`aspect-square rounded-sm ${isLight ? "bg-gray-100" : "bg-emerald-600/90"}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
