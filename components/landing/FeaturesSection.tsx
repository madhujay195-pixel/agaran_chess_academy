import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/landing/FeatureCard";
import { features } from "@/lib/features";

export function FeaturesSection() {
  return (
    <section id="features" className="bg-gray-50 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to master chess"
          description="Powerful tools designed to help you train smarter, analyze deeper, and compete at your highest level."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
