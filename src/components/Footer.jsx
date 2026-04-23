import { HeartPulse, Mail, Phone, MapPin, Twitter, Facebook, Instagram, Linkedin, ArrowRight, ShieldCheck, Award, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import FloatingIcons from './ui/FloatingIcons';

const footerLinks = [
  {
    title: "Patient Care",
    links: [
      { name: "Find a Doctor", href: "#doctors" },
      { name: "Medical Services", href: "#services" },
      { name: "Telemedicine", href: "#" },
      { name: "Patient Stories", href: "#testimonials" }
    ]
  },
  {
    title: "Medical Hub",
    links: [
      { name: "About Zospital", href: "#about" },
      { name: "Clinical Research", href: "#" },
      { name: "Global Standards", href: "#" },
      { name: "Contact Center", href: "#book" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 px-8 md:px-12 overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <FloatingIcons icons={['HeartPulse', 'ShieldCheck', 'Globe']} count={20} />
        <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-accent/20 rounded-full blur-[250px]" />
        <div className="absolute bottom-0 left-0 w-[1200px] h-[1200px] bg-teal/20 rounded-full blur-[250px]" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Grid */}
        <div className="grid lg:grid-cols-12 gap-12 md:gap-20 mb-24">
          
          {/* Brand & Manifesto */}
          <div className="lg:col-span-12 xl:col-span-4">
            <a href="#" className="flex items-center gap-4 mb-10 group">
              <motion.div
                whileHover={{ rotate: [-15, 15, 0], scale: 1.15 }}
                className="w-16 h-16 bg-accent rounded-[24px] flex items-center justify-center shadow-4xl shadow-accent/40"
              >
                <HeartPulse className="text-white" size={32} />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-black tracking-tighter text-white uppercase italic leading-none">
                  ZOSPITAL<span className="text-accent">[+]</span>
                </span>
                <span className="text-[9px] text-accent font-black uppercase tracking-[0.8em] mt-1">Sovereign Authority</span>
              </div>
            </a>
            <p className="text-white/30 leading-relaxed mb-10 text-lg md:text-xl font-light tracking-tight max-w-lg italic">
              "Redefining the architecture of medical sovereignty. Bridging global excellence with high-precision compassionate care."
            </p>
            <div className="flex gap-6">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -10, backgroundColor: '#ffffff', color: '#003b7a' }}
                  className="w-14 h-14 bg-white/5 border border-white/10 rounded-[22px] flex items-center justify-center text-white/50 hover:text-primary transition-all shadow-xl"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-12 xl:col-span-5 grid grid-cols-2 md:grid-cols-2 gap-12 md:gap-20">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h4 className="text-accent font-black mb-12 uppercase tracking-[0.5em] text-[11px] md:text-xs">
                  {column.title}
                </h4>
                <ul className="space-y-8">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href} 
                        className="text-white/40 hover:text-white font-medium text-lg transition-all flex items-center gap-4 group"
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 shadow-[0_0_15px_rgba(31,223,178,0.8)]" />
                        <span className="group-hover:translate-x-2 transition-transform duration-500">{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Intelligence Newsletter */}
          <div className="lg:col-span-12 xl:col-span-3">
            <h4 className="text-white font-black mb-12 uppercase tracking-[0.5em] text-[11px] md:text-xs">
              Medical Intelligence
            </h4>
            <p className="text-white/40 text-base font-light mb-10 italic leading-relaxed">
              Curated surgical breakthroughs and global medical standards updates directly to your inbox.
            </p>
            <div className="relative group p-1 bg-white/5 rounded-[28px] focus-within:bg-white/10 transition-colors">
              <input 
                type="email" 
                placeholder="Intelligence ID (Email)"
                className="w-full bg-transparent border-none rounded-[24px] py-6 px-8 text-sm text-white placeholder:text-white/20 focus:outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-white text-primary px-8 rounded-[22px] font-black uppercase text-[10px] tracking-widest hover:bg-accent hover:text-white transition-all shadow-2xl">
                Activate
              </button>
            </div>
            
            {/* Accreditation Grid */}
            <div className="mt-14 grid grid-cols-2 gap-6">
               <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                  <ShieldCheck size={20} className="text-accent" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/40 leading-tight">ISO-27001 <br/> Certified</span>
               </div>
               <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                  <Award size={20} className="text-accent" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/40 leading-tight">Elite Tier <br/> Distinction</span>
               </div>
            </div>
          </div>
        </div>

        {/* Global Access Protocol Bar */}
        <div className="pt-20 border-t border-white/10">
          <div className="grid xl:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col md:flex-row gap-10 md:gap-24 items-center justify-center xl:justify-start">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-white/5 rounded-[24px] flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-700 shadow-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white font-black text-xl tracking-tighter leading-none mb-2">+91 (234) 567 8900</p>
                  <p className="text-[10px] uppercase font-black tracking-[0.4em] text-white/20">Sovereign Priority Line</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 bg-white/5 rounded-[24px] flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-700 shadow-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-white font-black text-xl tracking-tighter leading-none mb-2">board@zospital.medical</p>
                  <p className="text-[10px] uppercase font-black tracking-[0.4em] text-white/20">Executive Secretariat</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12 justify-center xl:justify-end">
              <div className="flex gap-10">
                <a href="#" className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] hover:text-accent transition-all">Privacy protocol</a>
                <a href="#" className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] hover:text-accent transition-all">Standards</a>
              </div>
              <p className="text-white/10 text-[10px] font-black uppercase tracking-[0.6em]">
                © {new Date().getFullYear()} ZOSPITAL GROUP
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
