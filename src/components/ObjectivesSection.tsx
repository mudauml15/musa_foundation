import { Sparkles, Building, Wrench, Shield, Heart } from "lucide-react";

const objectives = [
  {
    icon: Sparkles,
    title: "Transform",
    description: "To transform the lives of children from marginalized and vulnerable families by removing financial barriers to education through the payment of school fees, provision of school uniforms, and nutritious food packs.",
  },
  {
    icon: Building,
    title: "Build",
    description: "To build the character and life foundations of marginalized children by teaching Christian values and the Word of God, nurturing moral integrity, responsibility, and leadership.",
  },
  {
    icon: Wrench,
    title: "Equip",
    description: "To equip children and youth with entrepreneurial and life skills through Dream Hub workshops and practical training programs that prepare them for economic independence.",
  },
  {
    icon: Shield,
    title: "Protect",
    description: "To protect vulnerable children who are abused, neglected, or at risk by providing counseling, pastoral care, and referrals while working with community stakeholders.",
  },
  {
    icon: Heart,
    title: "Provide",
    description: "To provide safe, supportive spaces where children can freely express their challenges and concerns without fear of judgment, fostering healing, trust, and personal growth.",
  },
];

const ObjectivesSection = () => {
  return (
    <section id="objectives" className="section-padding bg-primary">
      <div className="container-narrow">
        <div className="text-center mb-14">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Our Objectives</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mt-2">
            What We Stand For
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((obj, i) => (
            <div
              key={obj.title}
              className={`bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors ${
                i >= 3 ? "sm:col-span-1 lg:col-span-1" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-heart-red/20 flex items-center justify-center mb-5">
                <obj.icon className="w-6 h-6 text-heart-red" />
              </div>
              <h3 className="text-xl font-heading font-bold text-primary-foreground mb-3">
                {obj.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectivesSection;
