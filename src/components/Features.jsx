import { motion } from 'motion/react';
import SectionWrapper from './ui/SectionWrapper';
import FloatingIcons from './ui/FloatingIcons';
import { 
  Zap, 
  Shield, 
  Clock, 
  Users, 
  Globe, 
  Sparkles 
} from 'lucide-react';

const features = [
  {
    title: "Instant Verification",
    desc: "100% verified specialists with global accreditation and ISO-9001 standards.",
    icon: Shield,
    color: "bg-blue-600",
    shadow: "shadow-blue-500/20"
  },
  {
    title: "Rapid Response",
    desc: "Average 15-minute response time from our medical coordination desk.",
    icon: Clock,
    color: "bg-emerald-600",
    shadow: "shadow-emerald-500/20"
  },
  {
    title: "Expert Network",
    desc: "Direct access to over 250+ world-class surgeons and diagnostic pioneers.",
    icon: Users,
    color: "bg-indigo-600",
    shadow: "shadow-indigo-500/20"
  },
  {
    title: "Seamless Flow",
    desc: "From initial inquiry to surgical recovery, we handle every logistics detail.",
    icon: Zap,
    color: "bg-accent",
    shadow: "shadow-accent/20"
  },
  {
    title: "Global Reach",
    desc: "Operating in 12+ cities with dedicated international patient suites.",
    icon: Globe,
    color: "bg-teal-600",
    shadow: "shadow-teal-500/20"
  },
  {
    title: "Smart Care",
    desc: "AI-powered diagnostic tracking and precision medical assessments.",
    icon: Sparkles,
    color: "bg-violet-600",
    shadow: "shadow-violet-500/20"
  }
];

export default function Features() {
  return (
    <SectionWrapper id="features" className="bg-primary/[0.02] relative py-24 md:py-32 rounded-t-[80px] md:rounded-t-[120px] z-30 overflow-hidden">
      <FloatingIcons icons={['Activity', 'ShieldCheck', 'Dna']} count={8} />

      <div className="text-center max-w-2xl mx-auto mb-16 px-4 relative z-10">
        <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-accent/10">The Zospital Advantage</span>
        <h2 className="text-4xl md:text-5xl font-display font-black text-primary mb-6 tracking-tighter leading-tight">
          Why We Are <span className="text-accent italic font-light">Trusted</span> By Thousands
        </h2>
        <p className="text-primary/40 text-base font-light leading-relaxed">
          Combining human empathy with high-tech infrastructure to deliver healthcare that feels personal and performs with precision.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 relative z-10">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`group relative p-10 md:p-12 rounded-[48px] transition-all duration-700 bg-white border border-primary/5 hover:border-transparent hover:shadow-2xl ${feature.shadow} overflow-hidden cursor-pointer`}
          >
            {/* Background Color Flare on Hover */}
            <div className={`absolute inset-0 ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
            
            <div className="relative z-10">
              <div className={`w-16 h-16 rounded-2xl ${feature.color} text-white flex items-center justify-center mb-10 shadow-lg ${feature.shadow} group-hover:bg-white group-hover:text-primary transition-all duration-700`}>
                <feature.icon size={32} strokeWidth={1.5} />
              </div>
              
              <h3 className="text-xl md:text-2xl font-display font-black text-primary mb-4 tracking-tight group-hover:text-white transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-primary/40 text-sm md:text-base leading-relaxed font-light group-hover:text-white/80 transition-colors duration-500">
                {feature.desc}
              </p>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 text-white/5 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
              <feature.icon size={140} strokeWidth={1} />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
