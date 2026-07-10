import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-gray-900"
        >
          <span
            className="flex size-8 items-center justify-center rounded-lg bg-emerald-600 text-sm text-white"
            aria-hidden="true"
          >
            ♔
          </span>
          Agaran Chess Academy
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 sm:flex">
          <a
            href="#features"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
          >
            Features
          </a>
          <a
            href="#cta"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
          >
            Get Started
          </a>
        </nav>

        <Button href="#cta" size="sm" className="hidden sm:inline-flex">
          Start Training
        </Button>
      </div>
    </header>
  );
}
