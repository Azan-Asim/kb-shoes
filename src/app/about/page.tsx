import { SectionHeading } from "@/components/site";
import { stats, services } from "@/data/catalog";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About Us"
        title="A footwear brand with a luxury-first identity"
        description="KB Collection was designed to feel like a premium boutique with modern commerce structure and a royal blue signature."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[34px] bg-foreground p-8 text-white">
          <h2 className="font-display text-4xl font-semibold">Fashion-led, simple to shop, memorable to return to.</h2>
          <p className="mt-4 max-w-2xl text-white/75 leading-7">
            The brand direction merges clean layouts, bold KB typography, dotted circular cues, and polished blue-black contrast.
            It is meant for ladies and kids footwear shoppers who expect both style and clarity.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[28px] border border-black/5 bg-white p-5 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
              <p className="text-3xl font-semibold text-foreground">{stat.value}</p>
              <p className="mt-2 text-sm text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <div key={service} className="rounded-[28px] border border-black/5 bg-white p-6 text-foreground/70 shadow-[0_20px_70px_rgba(15,79,181,0.08)]">
            {service}
          </div>
        ))}
      </div>
    </div>
  );
}