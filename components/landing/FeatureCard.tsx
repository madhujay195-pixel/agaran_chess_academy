import type { Feature } from "@/lib/features";

type FeatureCardProps = {
  feature: Feature;
};

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <article className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100/50 sm:p-8">
      <div
        className="mb-5 flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl transition-colors group-hover:bg-emerald-100"
        aria-hidden="true"
      >
        {feature.icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-gray-600">
        {feature.description}
      </p>
    </article>
  );
}
