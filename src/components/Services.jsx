import SectionWrapper from './ui/SectionWrapper';
import { motion } from 'motion/react';
import { 
  Heart, 
  Brain, 
  Eye, 
  Dna, 
  Bone, 
  FlaskConical, 
  ChevronRight,
  Activity,
  BrainCircuit,
  Baby
} from 'lucide-react';
import FloatingIcons from './ui/FloatingIcons';

const services = [
  {
    title: 'Cardiology',
    desc: 'Comprehensive heart care using non-invasive and surgical techniques.',
    icon: Heart,
    color: 'from-rose-500 to-red-600',
    blob: 'bg-rose-500/10'
  },
  {
    title: 'Neurology',
    desc: 'Advanced treatment for disorders of the brain, spinal cord, and nerves.',
    icon: Brain,
    color: 'from-blue-500 to-indigo-600',
    blob: 'bg-blue-500/10'
  },
  {
    title: 'Genetics',
    desc: 'Cutting-edge genetic screening and personalized medicine solutions.',
    icon: Dna,
    color: 'from-fuchsia-500 to-purple-600',
    blob: 'bg-fuchsia-500/10'
  },
  {
    title: 'Ophthalmology',
    desc: 'Complete vision care from standard exams to complex surgeries.',
    icon: Eye,
    color: 'from-emerald-500 to-teal-600',
    blob: 'bg-emerald-500/10'
  },
  {
    title: 'Orthopedics',
    desc: 'Expert care for bones, joints, ligaments, tendons, and muscles.',
    icon: Bone,
    color: 'from-orange-400 to-amber-600',
    blob: 'bg-orange-500/10'
  },
  {
    title: 'Diagnostics',
    desc: 'High-precision lab testing and imaging with lightning-fast results.',
    icon: FlaskConical,
    color: 'from-sky-400 to-blue-500',
    blob: 'bg-sky-500/10'
  },
];

export default function Services() {
  return (
    <SectionWrapper id="services" className="bg-primary/5 py-20 md:py-28 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-teal/10 rounded-full blur-[180px]" />
      </div>
      
      <FloatingIcons icons={['Activity', 'BrainCircuit', 'Baby']} count={6} />
      
      <div className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20 px-4">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-accent/10 text-center">Medical Ecosystem</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6 tracking-tighter leading-tight">
            Our Advanced <span className="text-accent italic font-light">Specialties</span>
          </h2>
          <p className="text-primary/40 text-base font-light leading-relaxed">
            Multi-disciplinary healthcare solutions tailored for complexity and precision, powered by global medical pioneers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative p-10 md:p-12 rounded-[60px] bg-white border border-primary/5 shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden cursor-pointer"
            >
              {/* Corner Accent */}
              <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-bl-full`} />
              
              <div className={`w-14 h-14 rounded-2xl ${service.blob} flex items-center justify-center mb-10 group-hover:bg-gradient-to-br ${service.color} group-hover:text-white transition-all duration-700`}>
                <service.icon className="text-accent group-hover:text-white transition-colors" size={28} strokeWidth={1.5} />
              </div>
              
              <h3 className="text-lg md:text-xl font-display font-black text-primary mb-4 group-hover:text-accent transition-colors tracking-tight leading-tight">{service.title}</h3>
              <p className="text-primary/40 leading-relaxed mb-10 text-sm font-light group-hover:text-primary/60 transition-colors">
                {service.desc}
              </p>
              
              <div className="flex items-center gap-3">
                 <div className={`w-12 h-1 bg-gradient-to-r ${service.color} rounded-full transition-all group-hover:w-20`} />
                 <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary/30 group-hover:text-accent transition-colors">Explore</span>
              </div>
              
              <ChevronRight size={24} className="absolute bottom-12 right-12 text-primary/10 group-hover:text-accent group-hover:translate-x-2 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
