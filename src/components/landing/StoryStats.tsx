const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "2000+", label: "Successful Projects" },
  { value: "1900+", label: "Happy Clients" },
  { value: "267+", label: "5 Star Reviews" },
];

export const StoryStats = () => {
  return (
    <section className="px-4 sm:px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <p className="text-sm font-bold tracking-widest text-accent mb-4">OUR STORY</p>
            <h2 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-8">
              The Team Behind <br />
              the <span className="text-gradient-brand">Results</span>
            </h2>
          </div>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              With a powerhouse team of over 50 specialists based in the United States, we
              provide cutting-edge digital marketing strategies to a diverse portfolio of
              400+ American businesses. As the top-rated SEO agency on Google, we maintain
              a stellar 5-star rating backed by more than 450 verified client reviews.
            </p>
            <p>
              Statistics are great, but what actually matters is your ROI. Our mission is
              straightforward: we amplify your online visibility to directly increase your
              revenue. We don't just promise results; we deliver them—moving partners from
              page ten to the #1 spot.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-card rounded-3xl p-8 text-center hover:border-primary/30 transition-colors"
            >
              <div className="text-5xl lg:text-6xl font-extrabold text-gradient-brand mb-2">
                {s.value}
              </div>
              <p className="text-sm text-muted-foreground tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
