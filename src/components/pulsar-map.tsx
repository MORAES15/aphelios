/* eslint-disable @next/next/no-img-element -- SVG served from /public, no Next Image optimization needed */

type PulsarMapProps = {
  className?: string;
  title?: string;
  priority?: boolean;
};

// Pioneer plaque pulsar map (Frank Drake, 1972).
// Source asset: https://commons.wikimedia.org/wiki/File:Pioneer_plaque_sun.svg
// The file in /public/pulsar-map.svg has been processed to remove the cream background
// and recolor all strokes/fills to Signal White (#F4F1E8) so it reads on the Void black base.

export function PulsarMap({
  className,
  title = "Aphelios · Pioneer pulsar map",
  priority = true,
}: PulsarMapProps) {
  return (
    <img
      src="/pulsar-map.svg"
      alt={title}
      className={className}
      draggable={false}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
