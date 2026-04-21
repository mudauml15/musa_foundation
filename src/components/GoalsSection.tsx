import { Target, Award, TrendingDown, Handshake, Globe, Briefcase, Sprout } from "lucide-react";

const goals = [
  {
    icon: Target,
    title: "Expand Educational Reach",
    desc: "Reach and support vulnerable children struggling to attend school by 2030, ensuring access to education and essential learning support.",
  },
  {
    icon: Award,
    title: "Bursaries & Academic Incentives",
    desc: "Award bursaries annually to vulnerable children, and reward academic excellence through prizes for top-performing learners every year.",
  },
  {
    icon: TrendingDown,
    title: "Eliminate School Dropouts",
    desc: "Achieve and maintain zero school dropouts within our partner schools by actively monitoring, tracking, and intervening for every at-risk child.",
  },
  {
    icon: Handshake,
    title: "Long-Term Child Sponsorships",
    desc: "Secure committed partners and individual sponsors who will financially support sponsored children throughout their entire schooling journey.",
  },
  {
    icon: Globe,
    title: "Expand Through Faith Networks",
    desc: "Operate in every country where Christ Global Ministries has an assembly, ensuring sponsored children receive mentorship and pastoral care.",
  },
  {
    icon: Briefcase,
    title: "Skills & Entrepreneurship",
    desc: "Train children and youth in practical skills and entrepreneurship, supporting small businesses in their communities to eradicate poverty by 2030.",
  },
  {
    icon: Sprout,
    title: "Family Sustainability",
    desc: "Establish income-generating projects for caregivers — community gardens, baking, sewing groups — to strengthen household stability.",
  },
];

const GoalsSection = () => {
  return (
    <section id="goals" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-14">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Looking Ahead</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Goals of the Foundation
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Our long-term commitments to building a generation rooted in knowledge, faith, dignity, and hope.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal, i) => (
            <div
              key={goal.title}
              className="bg-card rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow border-t-4 border-heart-red/80 relative overflow-hidden"
            >
              <span className="absolute top-4 right-5 text-5xl font-heading font-black text-heart-red/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <goal.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-3 relative">
                {goal.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed relative">
                {goal.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoalsSection;