import aboutImg from "@/assets/about-children.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Our Story</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Every Child Deserves a Strong Foundation
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src={aboutImg}
              alt="Children learning in a classroom"
              className="w-full h-full object-cover"
              loading="lazy"
              width={1024}
              height={680}
            />
          </div>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              The Musa Zondo Legacy Foundation was established out of a deep burden for children growing up in marginalized communities where poverty, instability, and lack of access to education continue to limit their future.
            </p>
            <p>
              At the heart of the foundation is a simple but powerful belief: <strong className="text-foreground">every child deserves a strong foundation through education, care, and hope.</strong>
            </p>
            <p>
              The foundation is Christian-focused, grounded in the values of love, compassion, service, and integrity. It was founded by Musa Zondo, a Christian minister gifted in preaching, spiritual healing, and pastoral guidance.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-5 text-muted-foreground leading-relaxed md:order-1">
            <p>
              Beyond meeting educational needs, the foundation serves as an instrument of evangelism and outreach, offering children spiritual guidance, moral grounding, and hope rooted in Christian faith.
            </p>
            <p>
              Through mentorship, prayer, values-based support, and positive role modeling, we seek to nurture the whole child — academically, emotionally, and spiritually.
            </p>
            <p>
              We work together with the community to identify solutions to tackle teenage pregnancy, alcohol and substance abuse, addiction, financial difficulties, peer pressure and academic obstacles which cause children to drop out from school.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-cream rounded-2xl p-8 border-l-4 border-heart-red">
            <h3 className="text-lg font-heading font-bold text-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground">
              A future where every child from any background is supported through Christian-inspired education to reach their full potential.
            </p>
          </div>
          <div className="bg-cream rounded-2xl p-8 border-l-4 border-primary">
            <h3 className="text-lg font-heading font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground">
              To provide vulnerable children with access to education and essential needs through care, dignity and strong Christian values to build strong foundations that enable lasting hope and opportunity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
