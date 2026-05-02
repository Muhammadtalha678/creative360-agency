import { ArrowUpRight, Search, MousePointerClick, Code2, Share2 } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO (Search Engine Optimization)",
    desc: "We don't just \"rank\" websites; we occupy the digital high ground. Our team hunts down the most competitive keywords in the USA and dominates them, dragging your brand out of the shadows and onto page one.",
  },
  {
    icon: MousePointerClick,
    title: "Google Ads",
    desc: "Why wait for the algorithm when you can jump the line? We build surgical PPC campaigns that hit your target audience right where they live. No wasted spend, no fluff—just high-intent clicks.",
  },
  {
    icon: Code2,
    title: "Website Design & Development",
    desc: "A pretty site is useless if it doesn't sell. We build high-performance digital storefronts that look stunning and convert like crazy. From sleek UX to lightning-fast backend code.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Stop shouting into the void. We create thumb-stopping content that turns casual scrollers into a dedicated community—across TikTok, Instagram, LinkedIn and more.",
  },
];

export const Services = () => {
  return (
    <section className="px-4 sm:px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-sm font-bold tracking-widest text-accent mb-4">OUR BEST SERVICES</p>
            <h2 className="text-5xl lg:text-6xl font-extrabold leading-tight max-w-2xl">
              The Full Throttle <br />
              <span className="text-gradient-brand">Growth Engine</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 pill px-6 py-3 border border-border hover:bg-secondary transition-colors text-sm font-semibold w-fit"
          >
            View All Services <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-muted-foreground leading-relaxed max-w-3xl mb-12">
          Let's be real, most "full-service" agencies in the USA are just collections of
          freelancers in a trench coat. We're different. We've built a coordinated strike
          team that hits your market from every conceivable angle.
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="group glass-card rounded-3xl p-8 hover:border-primary/40 transition-all hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center">
                  <s.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-foreground group-hover:rotate-45 transition-all" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
              <a href="#" className="text-sm font-semibold text-gradient-brand">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
