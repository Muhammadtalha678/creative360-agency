import { Check, ArrowRight } from "lucide-react";

const ops = [
  "We detect and resolve issues in real-time",
  "Direct access to human experts, not bots",
  "Hands-off updates for speed & security",
  "Secure daily snapshots at the edge",
  "Built-in SSL, caching, and advanced shields",
];

const support = [
  "Strategic leadership rooted in performance",
  "Digital strategy, funnels & scalability roadmaps",
  "Budget stewardship, audits & creative direction",
  "Direct partnership with your internal teams",
  "Expert Email, SMS, CRM & CRO Execution",
];

const Block = ({
  tagline,
  title,
  features,
  body,
  cta,
  reverse,
}: {
  tagline: string;
  title: string;
  features: string[];
  body: string;
  cta: string;
  reverse?: boolean;
}) => (
  <div className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
    <div className="relative aspect-square rounded-3xl overflow-hidden glass-card p-8 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-brand opacity-20" />
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent/40 rounded-full blur-3xl" />
      <div className="relative text-center">
        <p className="text-7xl font-extrabold text-gradient-brand mb-4">"</p>
        <p className="text-2xl font-bold italic">{tagline}</p>
      </div>
    </div>
    <div>
      <h3 className="text-4xl lg:text-5xl font-extrabold mb-8">{title}</h3>
      <ul className="space-y-3 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-foreground/90">
            <span className="mt-1 w-5 h-5 rounded-full bg-gradient-brand flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground leading-relaxed mb-6">{body}</p>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 pill px-6 py-3 bg-gradient-brand text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
      >
        {cta} <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  </div>
);

export const FeatureBlocks = () => {
  return (
    <section className="px-4 sm:px-8 py-24 space-y-32">
      <div className="max-w-7xl mx-auto">
        <Block
          tagline="Mindblowing Results."
          title="Website Operations"
          features={ops}
          body="Keep your website running smoothly and performing at its best with our full-service maintenance solutions."
          cta="Hire Us"
        />
      </div>
      <div className="max-w-7xl mx-auto">
        <Block
          reverse
          tagline="Clear strategy. Real movement. Proven results."
          title="Flexible Support, Scaled to You"
          features={support}
          body="Receive actionable, strategic guidance across your entire digital landscape — from ads and analytics to growth — delivered by marketers who've led at the highest level."
          cta="Let's Chat"
        />
      </div>
    </section>
  );
};
