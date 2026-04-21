import heroImg from "@/assets/hero-children.jpg";
import logo from "@/assets/logo.png";

const HeroSection = () => {
  return (
    <section className="relative bg-background pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="px-4 md:px-0">
        {/* Logo + wordmark */}
        <div className="flex flex-col items-center text-center mb-8 animate-fade-up container-narrow mx-auto">
          <img src={logo} alt="Musa Zondo Legacy Foundation logo" className="h-20 w-20 md:h-24 md:w-24 mb-4" />
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-primary leading-tight">
            Musa Zondo Legacy
          </h1>
          <p className="text-3xl md:text-5xl lg:text-6xl font-heading font-black text-primary tracking-wide">
            FOUNDATION
          </p>
          <p className="mt-4 text-base md:text-lg italic text-foreground/80 font-heading">
            "Building strong foundations for every child's future"
          </p>
        </div>

        {/* Hero photo with verse card */}
        <div className="relative w-full overflow-hidden shadow-2xl">
          <img
            src={heroImg}
            alt="Children learning in a classroom"
            className="w-full h-[280px] md:h-[520px] object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-4 md:bottom-6 w-[92%] md:w-[70%] max-w-3xl rounded-2xl px-6 py-4 md:px-8 md:py-5 text-center bg-white/15 backdrop-blur-md border border-white/25 shadow-xl">
            <p className="font-heading font-bold text-white text-base md:text-lg drop-shadow-md">Proverbs 22:6</p>
            <p className="text-sm md:text-base text-white/95 italic mt-1 leading-relaxed drop-shadow-md">
              "Train up a child in the way he should go: and when he is old, he will not depart from it."
            </p>
          </div>
        </div>

        {/* Vision + Mission cards */}
        <div className="container-narrow mx-auto mt-8 md:mt-10 space-y-5">
          <div className="flex items-stretch gap-3 md:gap-5">
            <div className="flex-shrink-0 w-20 md:w-32 bg-primary rounded-2xl flex items-center justify-center">
              <div className="text-primary-foreground text-center font-heading">
                <p className="text-xs md:text-sm opacity-80 leading-tight">Our</p>
                <p className="text-lg md:text-2xl font-bold leading-tight">Vision</p>
              </div>
            </div>
            <div className="flex-1 bg-primary rounded-2xl px-5 py-4 md:px-7 md:py-5 flex items-center">
              <p className="text-primary-foreground text-sm md:text-base leading-relaxed">
                A future where every child from any background is supported through Christian-inspired education to reach their full potential.
              </p>
            </div>
          </div>

          <div className="flex items-stretch gap-3 md:gap-5">
            <div className="flex-shrink-0 w-20 md:w-32 bg-primary rounded-2xl flex items-center justify-center">
              <div className="text-primary-foreground text-center font-heading">
                <p className="text-xs md:text-sm opacity-80 leading-tight">Our</p>
                <p className="text-lg md:text-2xl font-bold leading-tight">Mission</p>
              </div>
            </div>
            <div className="flex-1 bg-primary rounded-2xl px-5 py-4 md:px-7 md:py-5 flex items-center">
              <p className="text-primary-foreground text-sm md:text-base leading-relaxed">
                To provide vulnerable children with access to education and essential needs through care and strong Christian values to build strong foundations that enable lasting hope and opportunity.
              </p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="container-narrow mx-auto flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <a
            href="#donate"
            className="bg-heart-red text-accent-foreground px-8 py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity shadow-lg text-center"
          >
            Donate Now
          </a>
          <a
            href="#about"
            className="border-2 border-primary text-primary px-8 py-4 rounded-xl text-base font-semibold hover:bg-primary hover:text-primary-foreground transition-colors text-center"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
