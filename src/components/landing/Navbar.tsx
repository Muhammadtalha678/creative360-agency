import { Phone } from "lucide-react";

const links = ["Home", "About", "Services", "Projects", "Reviews", "Blog", "Contact"];

export const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-extrabold tracking-tight">
            creative
            <span className="text-gradient-brand">360</span>
            <span className="font-light">pro</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1 glass-card pill px-2 py-2">
          {links.map((l, i) => (
            <a
              key={l}
              href="#"
              className={`px-5 py-2 text-sm font-medium pill transition-colors ${
                i === 0 ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.toUpperCase()}
            </a>
          ))}
        </nav>

        <a
          href="tel:9735631729"
          className="hidden sm:inline-flex items-center gap-2 pill px-5 py-3 text-sm font-semibold bg-gradient-brand text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Phone className="w-4 h-4" />
          (973) 563-1729
        </a>
      </div>
    </header>
  );
};
