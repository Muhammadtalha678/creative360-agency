import { ArrowRight, Star } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-8 hero-bg overflow-hidden">
      {/* Decorative blurred orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary/20 rounded-full blur-[180px] -z-10" />
      <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-accent/20 rounded-full blur-[120px] -z-10 animate-float" />

      <div className="max-w-6xl mx-auto text-center">
        <p className="text-lg font-semibold tracking-widest text-foreground/90 mb-6">
          STOP SEARCHING
        </p>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[1.05] text-gradient-fade mb-12">
          YOU'VE FOUND THE TOP <br className="hidden sm:block" />
          DIGITAL MARKETING <br className="hidden sm:block" />
          AGENCY
        </h1>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          {/* Reviews card */}
          <div className="glass-card rounded-3xl p-6 text-left">
            <p className="text-xs font-bold tracking-widest text-foreground/80 mb-3">
              OUR CLIENTS LOVE WORKING WITH US
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500 flex items-center justify-center font-bold text-white">
                G
              </div>
              <div>
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm font-semibold">267+ 5 Star Reviews</p>
              </div>
            </div>
          </div>

          {/* Description + CTA */}
          <div className="text-left">
            <p className="text-muted-foreground leading-relaxed mb-6">
              Most agencies are great at sending monthly reports full of "vanity metrics"
              that don't pay the bills. We're different. We operate like a pack of
              wolves—calculated, aggressive, and hitting your market from every possible
              angle to ensure your competitors never see you coming.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 w-full pill px-8 py-5 font-bold bg-gradient-brand text-primary-foreground hover:opacity-90 transition-all hover:scale-[1.02]"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              BOOK A CALL WITH US
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Badges */}
        <div className="mt-16 glass-card rounded-full px-8 py-6 max-w-3xl mx-auto flex flex-wrap items-center justify-around gap-6">
          <div className="text-left">
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm">
              <span className="text-blue-400 font-bold">G</span>
              <span className="text-red-400 font-bold">o</span>
              <span className="text-yellow-400 font-bold">o</span>
              <span className="text-blue-400 font-bold">g</span>
              <span className="text-green-400 font-bold">l</span>
              <span className="text-red-400 font-bold">e</span>
              <span className="ml-2 text-muted-foreground">Reviews</span>
            </p>
          </div>
          <div className="px-4 py-2 rounded-lg bg-white/5 text-sm font-semibold flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500" />
            Google Partner
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center text-[8px] font-bold text-black text-center leading-tight">
              BEST<br/>2025<br/>AWARD
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
