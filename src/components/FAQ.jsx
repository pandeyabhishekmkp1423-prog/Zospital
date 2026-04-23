import { useState } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus, Minus, HelpCircle, Sparkles } from 'lucide-react';
import Button from './ui/Button';

const faqs = [
  {
    question: 'How do I book an appointment online?',
    answer: 'You can book an appointment by clicking the "Book Appointment" button in the header or filling out the contact form below the hero section. Our team will call you back within 15 minutes to confirm.',
  },
  {
    question: 'Are online consultations available?',
    answer: 'Yes, Zospital offers comprehensive tele-health services. You can consult with our top specialists from the comfort of your home via high-definition video calls.',
  },
  {
    question: 'Does Zospital accept my insurance?',
    answer: 'We partner with over 50+ major insurance providers globally. Please check our "Insurance Partners" section or bring your card during your visit for verification.',
  },
  {
    question: 'What should I bring for my first visit?',
    answer: 'Please bring a valid ID, your previous medical records (if any), current medications list, and your insurance card. Arriving 15 minutes early helps with the registration process.',
  },
  {
    question: 'Is emergency care available 24/7?',
    answer: 'Absolutely. Our Level-1 Trauma Center and emergency department are operational 24 hours a day, 365 days a year, with on-site specialists always available.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionWrapper id="faq" className="bg-primary/5 py-32 md:py-48 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-teal/10 rounded-full blur-[120px]" />
      
      <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-start relative z-10">
        {/* Header Side */}
        <div className="lg:col-span-12 xl:col-span-5 px-4">
          <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-6 block underline underline-offset-8 decoration-accent/10">Inquiry Desk</span>
          <h2 className="text-4xl md:text-6xl font-display font-black text-primary mb-10 tracking-tighter leading-tight relative">
            Common <span className="text-accent italic font-light">Questions</span>
             <Sparkles className="absolute -top-10 -right-4 text-accent/20" size={40} />
          </h2>
          <p className="text-lg md:text-xl text-primary/40 mb-12 leading-relaxed font-light tracking-tight">
            Everything you need to know about booking, insurance, and medical safety protocols at Zospital.
          </p>
          
          {/* Card Style Support UI */}
          <motion.div 
             whileHover={{ scale: 1.02 }}
             className="p-10 md:p-14 rounded-[56px] bg-primary text-white relative overflow-hidden shadow-4xl group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-bl-full group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative z-10">
              <p className="text-white/60 text-sm mb-10 font-bold uppercase tracking-[0.2em]">Still have questions?</p>
              <h4 className="text-2xl font-display font-black mb-10 leading-tight">Our coordination team is <br/> available for your 24/7.</h4>
              <Button onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} className="w-full py-6 bg-white text-primary rounded-[32px] font-black text-[10px] uppercase tracking-[0.4em] shadow-2xl hover:bg-accent hover:text-white transition-all transform hover:-translate-y-2">
                Contact Support
              </Button>
            </div>
            <HelpCircle className="absolute -bottom-8 -right-8 text-white/5" size={180} strokeWidth={1} />
          </motion.div>
        </div>

        {/* FAQ list */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-8 px-4 md:px-0">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`rounded-[40px] border transition-all duration-700 overflow-hidden relative group ${
                openIndex === index 
                ? 'bg-white border-accent/40 shadow-4xl' 
                : 'bg-white/70 border-primary/5 hover:border-accent/30 hover:bg-white hover:-translate-y-2'
              }`}
            >
              {/* Vibrant Hover Accent */}
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-10 md:p-14 text-left group relative z-10"
              >
                <div className="flex items-center gap-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-all duration-500 ${openIndex === index ? 'bg-accent text-white shadow-lg' : 'bg-primary/5 text-primary/30 group-hover:bg-accent/10 group-hover:text-accent'}`}>
                    0{index + 1}
                  </div>
                  <span className={`text-xl md:text-2xl font-display font-black transition-colors ${openIndex === index ? 'text-primary' : 'text-primary/70 group-hover:text-primary'} tracking-tight`}>
                    {faq.question}
                  </span>
                </div>
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-[20px] flex items-center justify-center transition-all ${openIndex === index ? 'bg-accent text-white rotate-180 shadow-2xl shadow-accent/40' : 'bg-primary/5 text-primary/40 group-hover:bg-accent/10 group-hover:text-accent'}`}>
                  <ChevronDown size={24} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-primary/5 relative z-10"
                  >
                    <div className="p-8 md:p-10 pt-4 text-primary text-base md:text-lg font-light tracking-tight leading-relaxed max-w-4xl opacity-70">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
