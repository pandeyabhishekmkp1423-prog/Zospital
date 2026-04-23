import SectionWrapper from './ui/SectionWrapper';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Marketing Executive',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80',
    content: 'The level of care I received at Zospital was unparalleled. The doctors took their time to explain everything.',
    rating: 5,
    color: 'bg-accent/5'
  },
  {
    name: 'Michael Chen',
    role: 'Software Architect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
    content: 'I was impressed by the seamless appointment system and the efficiency of the diagnostics lab.',
    rating: 5,
    color: 'bg-primary/5'
  },
  {
    name: 'Emma Rodriguez',
    role: 'Design Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80',
    content: "Zospital doesn't just treat illnesses; they focus on overall wellness. The follow-up is amazing.",
    rating: 4,
    color: 'bg-teal-500/5'
  },
];

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-white overflow-hidden relative py-32 md:py-48">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[180px]" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal/5 rounded-full blur-[180px]" />
      </div>

      <div className="relative z-10 px-4">
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-accent/10">Patient Stories</span>
          <h2 className="text-4xl md:text-6xl font-display font-black text-primary mb-8 tracking-tighter leading-tight">
            Voices of <span className="text-accent italic font-light">Trust</span>
          </h2>
          <p className="text-primary/40 text-base md:text-lg font-light leading-relaxed">
            Global standard care validated by the life stories of those we’ve helped heal.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 md:gap-16">
          {testimonials.map((testi, index) => (
            <motion.div
              key={testi.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={`relative p-12 md:p-14 rounded-[56px] ${testi.color} border border-primary/5 hover:border-accent/30 transition-all duration-700 shadow-xl hover:shadow-4xl group hover:-translate-y-4`}
            >
              {/* Vibrant Hover Overlay */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[56px] -z-10 ${
                index === 0 ? 'bg-accent/10' : index === 1 ? 'bg-primary/10' : 'bg-teal/10'
              }`} />

              <div className="absolute top-12 right-12 text-primary/5 group-hover:text-accent/20 transition-all group-hover:scale-110">
                <Quote size={80} strokeWidth={1} />
              </div>

              <div className="flex gap-2 mb-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < testi.rating ? 'fill-accent text-accent' : 'text-primary/10'} 
                  />
                ))}
              </div>

              <p className="text-primary text-lg md:text-xl font-light italic leading-loose mb-10 relative z-10 group-hover:text-primary transition-colors">
                "{testi.content}"
              </p>

              <div className="flex items-center gap-6">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl scale-0 group-hover:scale-125 transition-transform duration-700" />
                  <img
                    src={testi.image}
                    alt={testi.name}
                    className="relative w-20 h-20 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 border-4 border-white shadow-2xl"
                  />
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-accent rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-primary font-black tracking-tighter text-xl mb-1">{testi.name}</h4>
                  <p className="text-[10px] text-accent font-black uppercase tracking-[0.4em]">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
