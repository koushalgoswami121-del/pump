import { Dumbbell, Timer, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Dumbbell,
    title: "Elite Equipment",
    description: "Access to professional-grade machines and free weights for maximum gains.",
  },
  {
    icon: Zap,
    title: "High Intensity",
    description: "Specialized zones for HIIT and functional training to boost your metabolism.",
  },
  {
    icon: Users,
    title: "Expert Coaches",
    description: "Train with the best in the industry who are dedicated to your success.",
  },
  {
    icon: Timer,
    title: "24/7 Access",
    description: "Your schedule, your rules. Train whenever inspiration strikes.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-neon font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-5xl md:text-7xl font-heading font-black leading-none">
              PUSH BEYOND <br />
              <span className="text-stroke border-white/50">YOUR LIMITS</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm text-sm uppercase tracking-wider leading-relaxed">
            We provide the tools, the atmosphere, and the community. You provide the sweat and determination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-black p-10 group hover:bg-neon transition-colors duration-500 relative overflow-hidden"
            >
              <div className="relative z-10">
                <feature.icon className="h-12 w-12 text-neon mb-8 group-hover:text-black transition-colors" />
                <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-black transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/60 group-hover:text-black transition-colors">
                  {feature.description}
                </p>
              </div>
              {/* Subtle background image on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                <img 
                  src={`https://picsum.photos/seed/${feature.title.replace(/\s+/g, '-')}/600/600?grayscale`} 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
