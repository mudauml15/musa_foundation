import { GraduationCap, Backpack, UtensilsCrossed, Users, Cross } from "lucide-react";

const areas = [
  { icon: GraduationCap, title: "Education", desc: "School fees, tutoring, and academic support to keep children in school." },
  { icon: Backpack, title: "School Essentials", desc: "Uniforms, shoes, stationery, and backpacks for every child." },
  { icon: UtensilsCrossed, title: "Food Security", desc: "Nutritious food packs ensuring no child learns on an empty stomach." },
  { icon: Users, title: "Child Empowerment", desc: "Boy child and girl child empowerment through mentorship and life skills." },
  { icon: Cross, title: "Spiritual Healing", desc: "Pastoral care, prayer, and spiritual guidance for emotional wellbeing." },
];

const FocusAreasSection = () => {
  return (
    <section id="focus" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-14">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Key Areas</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Our Areas of Focus
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-card rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <area.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{area.title}</h3>
              <p className="text-sm text-muted-foreground">{area.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreasSection;
