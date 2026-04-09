import founderImg from "@/assets/founder.jpg";

const FounderSection = () => {
  return (
    <section id="founder" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Leadership</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Our Founder
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={founderImg}
                alt="Prophet Musa K. Zondo"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
                width={800}
                height={1000}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-6 pt-16">
                <h3 className="text-xl font-heading font-bold text-primary-foreground">
                  Dr. Musa K. Zondo
                </h3>
                <p className="text-primary-foreground/70 text-sm">Founder &amp; President</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Prophet Musa K. Zondo</strong> is the Founder and President of Kingdom of Christ Global Church, established in 2011 — a vibrant and dynamic ministry headquartered in Johannesburg, South Africa.
            </p>
            <p>
              A philanthropist and global trailblazer, Prophet Musa is mightily used by God in the Apostolic and Prophetic ministry. Over the past 14 years, he has launched more than 10 churches and raised numerous sons, daughters, and disciples for Jesus Christ across the body of Christ.
            </p>
            <p>
              He currently serves as the CEO of Musa K. Zondo Ministries, a global organization that has made a remarkable impact in Africa, the United States of America, the United Arab Emirates, and the Caribbean Islands.
            </p>
            <p>
              Prophet Musa also mentors and equips leaders in both the spiritual and business arenas. He serves as the Chairman of Kingdom Global Network, an international platform that unites and empowers ministries for global impact.
            </p>
            <p>
              He holds an <strong className="text-foreground">Honorary Doctorate in Theology</strong>, recognizing his outstanding contribution to ministry, leadership, and community transformation.
            </p>
            <p>
              He is married to <strong className="text-foreground">Pastor Nomthandazo Zondo</strong>, and together they are blessed with two beautiful children, Nkosinathi and Esethu Zondo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
