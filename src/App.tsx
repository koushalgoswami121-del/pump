import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import WorkoutPlans from "./components/WorkoutPlans";
import Locations from "./components/Locations";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-neon selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Gallery />
        <WorkoutPlans />
        <Locations />
        
        {/* CTA Section */}
        <section className="py-24 bg-neon text-black overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="flex whitespace-nowrap animate-marquee py-4">
              {Array(10).fill(0).map((_, i) => (
                <span key={i} className="text-9xl font-heading font-black mx-4">PUMP PUMP PUMP PUMP</span>
              ))}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-6xl md:text-9xl font-heading font-black mb-12 tracking-tighter leading-none">
              READY TO <br />TRANSFORM?
            </h2>
            <button className="bg-black text-neon hover:bg-white hover:text-black transition-all duration-300 rounded-none px-16 py-8 text-2xl font-black uppercase tracking-tighter">
              JOIN THE ELITE
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
