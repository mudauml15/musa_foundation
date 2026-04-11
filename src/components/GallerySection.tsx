import outreachImg from "@/assets/outreach.jpg";
import feedingImg from "@/assets/feeding.jpg";
import aboutImg from "@/assets/about-children.jpg";
import heroImg from "@/assets/hero-children.jpg";

const images = [
  { src: outreachImg, alt: "Community outreach — distributing school supplies", caption: "School Supplies Outreach" },
  { src: feedingImg, alt: "Feeding programme for children", caption: "Feeding Programme" },
  { src: aboutImg, alt: "Children learning in a classroom", caption: "Education Support" },
  { src: heroImg, alt: "Children at the foundation", caption: "Building Futures" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <span className="text-heart-red font-semibold text-sm tracking-widest uppercase">Gallery</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-2">
            Our Impact in Action
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.caption} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width={512}
                height={512}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-primary-foreground font-heading font-semibold text-sm">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
