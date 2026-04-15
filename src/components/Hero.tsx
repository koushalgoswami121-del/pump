import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
          alt="Intense Gym Training"
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-neon text-neon text-xs font-bold tracking-[0.3em] uppercase">
            Elite Performance Center
          </span>
          <h1 className="text-7xl md:text-[12rem] font-heading font-black leading-[0.8] mb-8 tracking-tighter">
            UNLEASH <br />
            <span className="text-neon">POWER</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 mb-10 font-light tracking-wide">
            Push your limits in a state-of-the-art facility designed for those who demand excellence. 
            No excuses. Just results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="bg-neon text-black hover:bg-white transition-all duration-300 rounded-none px-12 py-8 text-lg font-bold group">
              START TRAINING
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black rounded-none px-12 py-8 text-lg font-bold">
              VIEW PLANS
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex items-center gap-4 text-white/20">
          <span className="text-8xl font-heading font-black">01</span>
          <div className="h-px w-20 bg-white/20" />
          <span className="text-xs uppercase tracking-[0.5em] vertical-rl rotate-180">Evolution</span>
        </div>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="flex flex-col items-end gap-2 text-white/40">
          <span className="text-xs font-bold tracking-widest uppercase">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-neon" 
          />
        </div>
      </div>
    </section>
  );
}
