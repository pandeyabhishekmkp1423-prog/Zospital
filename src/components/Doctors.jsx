import SectionWrapper from './ui/SectionWrapper';
import { motion } from 'motion/react';
import { Linkedin, Twitter, Mail, Stethoscope, BrainCircuit, HeartPulse, Plus } from 'lucide-react';
import FloatingIcons from './ui/FloatingIcons';

const doctors = [
  {
    name: 'Dr. Alisha Sharma',
    role: 'Head of Cardiology',
    img: 'https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80',
    desc: 'Expert in non-invasive cardiac procedures with 15+ years experience.',
    color: 'accent'
  },
  {
    name: 'Dr. James Wilson',
    role: 'Senior Neurosurgeon',
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80',
    desc: 'Pioneer in minimally invasive brain surgery and neurological research.',
    color: 'teal'
  },
  {
    name: 'Dr. Maria Rodriguez',
    role: 'Chief of Pediatrics',
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80',
    desc: 'Dedicated to compassionate pediatric care and developmental health.',
    color: 'accent'
  },
  {
    name: 'Dr. Robert Chen',
    role: 'Orthopedic Specialist',
    img: 'https://images.unsplash.com/photo-1537367663815-41dec0160da3?auto=format&fit=crop&q=80',
    desc: 'Specializes in sports medicine and regenerative joint treatments.',
    color: 'teal'
  },
];

export default function Doctors() {
  return (
    <SectionWrapper id="doctors" className="bg-white py-20 md:py-32 relative overflow-hidden">
      <FloatingIcons icons={['Stethoscope', 'BrainCircuit', 'HeartPulse']} count={8} />
      
      {/* Interactive Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[180px] -translate-x-1/2" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-teal/5 rounded-full blur-[180px] translate-x-1/2" />
      </div>
      
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 relative z-10 px-4">
        <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-6 block underline underline-offset-8 decoration-accent/10">Clinical Leadership</span>
        <h2 className="text-3xl md:text-5xl font-display font-black text-primary mb-6 tracking-tighter leading-tight">
          Elite Medical <span className="text-accent italic font-light">Pioneers</span>
        </h2>
        <p className="text-primary/40 text-base font-light leading-relaxed">
          Guided by globally recognized leaders in neurological, cardiovascular, and regenerative diagnostics.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 relative z-10">
        {doctors.map((doc, index) => (
          <motion.div
            key={doc.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="group relative"
          >
            <div className="relative overflow-hidden rounded-[48px] mb-8 aspect-[4/5] shadow-3xl hover:shadow-[0_40px_100px_rgba(0,59,122,0.18)] transition-all duration-1000">
              <img
                src={doc.img}
                alt={doc.name}
                className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
              {/* Colored Overlay on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {/* Content on Image Hover */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="flex gap-4 mb-6">
                  {[Linkedin, Twitter, Mail].map((Icon, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      whileHover={{ scale: 1.1, backgroundColor: '#ffffff', color: '#003b7a' }}
                      className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white transition-all shadow-xl"
                    >
                      <Icon size={16} />
                    </motion.a>
                  ))}
                </div>
                <button className="w-full py-4 bg-accent text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-2xl hover:bg-white hover:text-accent transition-all">
                  <Plus size={16} /> View Profile
                </button>
              </div>
            </div>
            
            <div className="text-center px-4">
              <h3 className="text-lg md:text-xl font-display font-black text-primary group-hover:text-accent transition-colors tracking-tighter leading-tight">
                {doc.name}
              </h3>
              <p className="text-accent/60 text-[9px] font-black uppercase tracking-[0.4em] mt-2 mb-4">
                {doc.role}
              </p>
              <div className={`w-12 h-1 bg-accent/10 mx-auto rounded-full group-hover:w-24 group-hover:bg-accent transition-all duration-500`} />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
