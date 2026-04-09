import heroImg from "@/assets/hero-children.jpg";
import logo from "@/assets/logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Children learning in a classroom"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-primary/75" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-up">
        <img src={logo} alt="" className="h-24 w-24 mx-auto mb-6" />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-tight mb-4">
          Musa Zondo Legacy{" "}
          <span className="text-heart-red">Foundation</span>
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 font-heading italic mb-3">
          "Building strong foundations for every child's future"
        </p>
        <p className="text-sm md:text-base text-primary-foreground/70 max-w-xl mx-auto mb-10">
          Proverbs 22:6 — "Train up a child in the way he should go: and when he is old, he will not depart from it."
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#donate"
            className="bg-heart-red text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            Donate Now
          </a>
          <a
            href="#about"
            className="border-2 border-primary-foreground/40 text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
