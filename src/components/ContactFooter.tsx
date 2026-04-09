import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-14">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Contact Us
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card rounded-2xl p-8 text-center shadow-sm">
            <MapPin className="w-8 h-8 text-heart-red mx-auto mb-4" />
            <h3 className="font-heading font-bold text-foreground mb-2">Head Office</h3>
            <p className="text-sm text-muted-foreground">28 Staib Street, Maboneng, Johannesburg</p>
          </div>
          <div className="bg-card rounded-2xl p-8 text-center shadow-sm">
            <Phone className="w-8 h-8 text-heart-red mx-auto mb-4" />
            <h3 className="font-heading font-bold text-foreground mb-2">Phone</h3>
            <a href="tel:+27731213690" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              +27 73 121 3690
            </a>
          </div>
          <div className="bg-card rounded-2xl p-8 text-center shadow-sm">
            <Mail className="w-8 h-8 text-heart-red mx-auto mb-4" />
            <h3 className="font-heading font-bold text-foreground mb-2">Drop Off</h3>
            <p className="text-sm text-muted-foreground">School essentials, food packs, uniforms & more at our head office</p>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>NPC Registration Number: 2026/053904/08</p>
          <p>Registration Date: 22/01/2026</p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary py-10 px-4">
      <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Musa Zondo Legacy Foundation" className="h-8 w-8" />
          <span className="text-primary-foreground font-heading font-bold text-sm">
            Musa Zondo Legacy Foundation
          </span>
        </div>
        <p className="text-primary-foreground/50 text-xs text-center">
          © {new Date().getFullYear()} Musa Zondo Legacy Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export { ContactSection, Footer };
