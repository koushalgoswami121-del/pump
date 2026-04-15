import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "motion/react";

const branches = [
  {
    city: "New York",
    address: "789 Iron Avenue, Manhattan, NY 10001",
    phone: "+1 (212) 555-PUMP",
    hours: "24/7 Access",
    isMain: true
  },
  {
    city: "Los Angeles",
    address: "456 Muscle Beach Blvd, Santa Monica, CA 90401",
    phone: "+1 (310) 555-PUMP",
    hours: "24/7 Access",
    isMain: false
  },
  {
    city: "Chicago",
    address: "123 Steel Street, West Loop, IL 60661",
    phone: "+1 (312) 555-PUMP",
    hours: "24/7 Access",
    isMain: false
  },
  {
    city: "Miami",
    address: "321 Neon Drive, South Beach, FL 33139",
    phone: "+1 (305) 555-PUMP",
    hours: "24/7 Access",
    isMain: false
  }
];

export default function Locations() {
  return (
    <section id="locations" className="py-24 bg-black relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-0 right-0 opacity-[0.02] pointer-events-none select-none">
        <span className="text-[20rem] font-heading font-black leading-none">GLOBAL</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <span className="text-neon font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Find Us
          </span>
          <h2 className="text-5xl md:text-7xl font-heading font-black">
            OUR <span className="text-stroke border-white/50">LOCATIONS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Placeholder / Visual */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[400px] lg:h-full bg-white/5 border border-white/10 overflow-hidden group"
          >
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
              alt="Gym Location" 
              className="w-full h-full object-cover opacity-40 grayscale group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="flex items-center gap-3 text-neon mb-2">
                <MapPin className="h-6 w-6" />
                <span className="font-heading font-bold text-xl uppercase">Headquarters</span>
              </div>
              <p className="text-white/60 text-sm max-w-xs">
                Our flagship facility in New York City features 50,000 sq ft of pure performance space.
              </p>
            </div>
          </motion.div>

          {/* Branches List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {branches.map((branch, idx) => (
              <motion.div
                key={branch.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white/5 border border-white/10 hover:border-neon transition-colors group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-heading font-bold text-white group-hover:text-neon transition-colors">
                    {branch.city}
                  </h3>
                  {branch.isMain && (
                    <span className="text-[10px] bg-neon text-black px-2 py-0.5 font-bold uppercase tracking-widest">
                      Main
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-white/40 text-sm">
                    <MapPin className="h-4 w-4 shrink-0 text-neon" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/40 text-sm">
                    <Phone className="h-4 w-4 shrink-0 text-neon" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/40 text-sm">
                    <Clock className="h-4 w-4 shrink-0 text-neon" />
                    <span>{branch.hours}</span>
                  </div>
                </div>

                <button className="mt-6 w-full py-2 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                  Get Directions
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-16 p-8 bg-neon text-black flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center gap-3">
              <Mail className="h-6 w-6" />
              <span className="font-bold uppercase tracking-widest">support@pumpgym.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6" />
              <span className="font-bold uppercase tracking-widest">+1 (800) PUMP-NOW</span>
            </div>
          </div>
          <button className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
