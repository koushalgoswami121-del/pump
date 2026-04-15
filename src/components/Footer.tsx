import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="/" className="text-4xl font-heading font-black tracking-tighter text-neon mb-8 block">
              PUMP
            </a>
            <p className="text-white/60 max-w-md mb-8 leading-relaxed">
              The ultimate destination for those who take their fitness seriously. 
              Join the movement and redefine what's possible for your body and mind.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-neon transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-white/60 hover:text-neon transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-white/60 hover:text-neon transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
              <a href="#" className="text-white/60 hover:text-neon transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Programs", "Schedule", "Trainers", "Membership"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-neon transition-colors text-sm uppercase tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] mb-8">Location</h4>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              123 Iron Street, Steel City<br />
              Industrial District, 54321
            </p>
            <p className="text-white/60 text-sm">
              contact@pumpgym.com<br />
              +1 (555) 000-PUMP
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs uppercase tracking-widest">
            © 2024 PUMP GYM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/20 hover:text-white transition-colors text-xs uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/20 hover:text-white transition-colors text-xs uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
