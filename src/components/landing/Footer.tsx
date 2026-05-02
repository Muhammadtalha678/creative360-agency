export const Footer = () => {
  return (
    <footer className="px-4 sm:px-8 py-16 border-t border-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <span className="text-3xl font-extrabold tracking-tight">
            creative<span className="text-gradient-brand">360</span>
            <span className="font-light">pro</span>
          </span>
          <p className="text-muted-foreground mt-4 max-w-sm">
            The top digital marketing agency. Calculated, aggressive, and obsessed with
            your ROI.
          </p>
        </div>
        <div>
          <p className="font-bold mb-4">Services</p>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>SEO</li><li>Google Ads</li><li>Web Design</li><li>Social Media</li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-4">Company</p>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>About</li><li>Projects</li><li>Reviews</li><li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-sm text-muted-foreground">
        <p>© 2026 Creative 360 Pro. All rights reserved.</p>
        <p>Newark, NJ · (973) 563-1729</p>
      </div>
    </footer>
  );
};
