const items = [
  "Best Marketing Agency",
  "Digital Strategy",
  "Website Design",
  "Content",
  "SEO That Ranks",
  "Conversion-Focused",
  "Performance-Driven",
];

export const Marquee = () => {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <section className="py-12 border-y border-border bg-secondary/20 overflow-hidden">
      <div className="flex marquee whitespace-nowrap">
        {loop.map((t, i) => (
          <div key={i} className="flex items-center gap-8 px-8">
            <span className="text-3xl lg:text-5xl font-bold text-foreground/90">{t}</span>
            <span className="text-3xl lg:text-5xl text-gradient-brand">✳</span>
          </div>
        ))}
      </div>
    </section>
  );
};
