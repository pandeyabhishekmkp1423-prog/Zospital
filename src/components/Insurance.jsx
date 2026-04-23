import SectionWrapper from './ui/SectionWrapper';
import { motion } from 'motion/react';

const partners = [
  { name: 'Cigna', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Cigna_logo.svg' },
  { name: 'Aetna', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Aetna_logo.svg' },
  { name: 'MetLife', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/MetLife_Logo.svg' },
  { name: 'UnitedHealth', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/UnitedHealth_Group_logo.svg' },
  { name: 'BlueCross', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Blue_Cross_Blue_Shield_logo.svg' },
  { name: 'Allianz', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Allianz_logo.svg' },
];

export default function Insurance() {
  return (
    <SectionWrapper id="partners" className="bg-primary/5 py-16 border-y border-primary/5 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-30 pointer-events-none">
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal/5 rounded-full blur-[100px]" />
      </div>

      <div className="text-center mb-12 relative z-10">
        <span className="text-accent font-black text-[10px] uppercase tracking-[0.4em] mb-4 block underline underline-offset-8 decoration-accent/10">Official Coverage</span>
        <h2 className="text-2xl md:text-4xl font-display font-black text-primary tracking-tighter">
          Supported <span className="text-accent italic font-light">Global Partnerships</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-16 md:gap-24 items-center relative z-10 px-6">
        {partners.map((partner, index) => (
          <motion.div
            key={partner.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            whileHover={{ scale: 1.15 }}
            className="flex justify-center opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-6 md:h-10 w-auto object-contain relative z-10" 
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
