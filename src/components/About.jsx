import SectionWrapper from './ui/SectionWrapper';
import { motion } from 'motion/react';
import { Users, HeartPulse, ShieldCheck, Microscope, Stethoscope, Dna, Activity } from 'lucide-react';
import FloatingIcons from './ui/FloatingIcons';

const stats = [
  { label: 'Elite Doctors', value: '250+', icon: Stethoscope },
  { label: 'Patient Story', value: '50k+', icon: HeartPulse },
  { label: 'Global Safety', value: '99.9%', icon: ShieldCheck },
  { label: 'Care Centers', value: '12+', icon: Dna },
];

export default function About() {
  return (
    <SectionWrapper id="about" className="bg-white py-16 md:py-28 relative overflow-hidden">
      <FloatingIcons icons={['Dna', 'HeartPulse', 'ShieldCheck']} count={8} />

      {/* Side Color Block */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 hidden lg:block" />

      <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center relative z-10">
        {/* Image Side */}
        <div className="relative px-4 md:px-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Decorative Frame */}
            <div className="absolute inset-4 border-[2px] border-accent/20 rounded-[64px] translate-x-4 translate-y-4 pointer-events-none" />
            
            <div className="relative rounded-[60px] overflow-hidden border-[12px] border-white shadow-4xl group">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80"
                alt="Medical Team"
                className="w-full aspect-[4/5] object-cover scale-105 group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-60" />
              
              {/* Floating Badge */}
              <motion.div
                 animate={{ rotate: [0, 360] }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute top-10 left-10 w-32 h-32 hidden md:flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-[20px]" />
                <div className="relative w-full h-full rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center p-4">
                   <Activity className="text-white w-12 h-12" />
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute -bottom-10 -right-4 md:-bottom-12 md:-right-8 bg-accent p-8 md:p-10 rounded-[40px] shadow-4xl z-20 text-white"
          >
            <div className="flex items-center gap-6 md:gap-8">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-xl flex items-center justify-center text-white ring-1 ring-white/30">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-display font-black leading-none tracking-tighter">ISO 9001</p>
                <p className="text-[10px] text-white/60 mt-1.5 uppercase font-black tracking-[0.4em] leading-relaxed">Safety Standards<br />Certified Group</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Text Side */}
        <div className="px-4">
          <span className="text-accent font-black uppercase tracking-[0.5em] text-[10px] mb-6 block underline underline-offset-[12px] decoration-accent/10">The Zospital Legacy</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-8 md:mb-10 leading-[1.1] tracking-tighter">
            Redefining <span className="text-accent italic font-light">Global</span> Medical <br /> 
            Excellence.
          </h2>
          <p className="text-base text-primary/40 mb-10 md:mb-12 leading-relaxed font-light tracking-tight pr-6">
            Our mission is simple: bypass standard medical delays. We coordinate your entire surgical journey with high-definition precision, from world-class diagnostics to elite recovery suites.
          </p>

          <div className="grid grid-cols-2 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="space-y-4 group"
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 bg-primary/5 rounded-2xl text-primary group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-accent/20`}>
                    <stat.icon size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-display font-black text-primary tracking-tighter leading-none">{stat.value}</p>
                    <p className="text-[9px] font-black text-primary/20 uppercase tracking-[0.3em] mt-1.5">
                       {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
