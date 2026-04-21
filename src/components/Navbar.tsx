import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Objectives", href: "#objectives" },
  { label: "Goals", href: "#goals" },
  { label: "Focus Areas", href: "#focus" },
  { label: "Gallery", href: "#gallery" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm shadow-sm">
      <div className="container-narrow flex items-center justify-between px-4 py-3 md:px-8">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="Musa Zondo Legacy Foundation" className="h-10 w-10" />
          <div className="hidden sm:block">
            <span className="text-sm font-bold tracking-wide text-foreground font-heading">
              Musa Zondo Legacy
            </span>
            <span className="block text-xs text-muted-foreground font-body tracking-widest uppercase">
              Foundation
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#donate"
            className="bg-heart-red text-accent-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Give Now
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-muted-foreground hover:text-foreground font-medium border-b border-border/50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#donate"
            onClick={() => setOpen(false)}
            className="mt-3 block text-center bg-heart-red text-accent-foreground px-5 py-3 rounded-lg font-semibold"
          >
            Give Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
