import { ArrowRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="px-4 sm:px-8 py-24">
      <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[2.5rem] p-12 lg:p-20 text-center"
        style={{ background: "var(--gradient-brand)" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(0_0%_100%/0.2),transparent_50%)]" />
        <div className="relative">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-primary-foreground mb-6 leading-tight">
            Ready to dominate <br /> your market?
          </h2>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto mb-10">
            Get a 30-minute free consultation with our strategists and discover how we can
            blow your competition out of the water.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 pill px-8 py-5 bg-background text-foreground font-bold hover:scale-105 transition-transform"
          >
            Get 30 Min FREE Consultation <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
