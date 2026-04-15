import { motion } from "motion/react";

const images = [
  {
    url: "https://res.cloudinary.com/dlc8ltxwz/image/upload/v1776257002/frederick-shaw-Hb_EpXSTL4I-unsplash_iticyv.jpg",
    title: "Main Floor",
    className: "md:col-span-2 md:row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    title: "Free Weights",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=2070&auto=format&fit=crop",
    title: "Cardio Zone",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    title: "Functional Area",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    url: "https://res.cloudinary.com/dlc8ltxwz/image/upload/v1776257035/taylor-heery-_TyrA1RUaiI-unsplash_ntunnd.jpg",
    title: "Recovery Lounge",
    className: "md:col-span-2 md:row-span-1"
  }
];

export default function Gallery() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="text-neon font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Our Facility
          </span>
          <h2 className="text-5xl md:text-7xl font-heading font-black">
            THE <span className="text-stroke border-white/50">ATMOSPHERE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative group overflow-hidden ${img.className}`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <span className="text-2xl font-heading font-bold uppercase tracking-tighter text-neon">
                  {img.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
