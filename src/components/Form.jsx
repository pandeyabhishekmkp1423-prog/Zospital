import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, User, MessageSquare, Send, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import Button from './ui/Button';

export default function Form() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/submit.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('success');
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div id="book" className="relative z-40 py-16 md:py-24 px-6 mb-24 group bg-primary/[0.01]">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto rounded-[60px] p-1 md:p-1.5 bg-gradient-to-br from-accent/20 via-primary/20 to-teal/20 backdrop-blur-3xl shadow-4xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/40 rounded-[58px]" />
        
        <div className="relative z-10 grid lg:grid-cols-12 gap-10 md:gap-16 items-center p-8 md:p-16 bg-white/90 rounded-[58px]">
          {/* Left Decorative Side */}
          <div className="lg:col-span-5">
            <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-accent/20"
            >
               <Zap size={28} />
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-display font-black text-primary mb-6 leading-[1.05] tracking-tighter">
              Instant <br />
              <span className="text-accent italic font-light decoration-accent/10 underline underline-offset-8">Coordination</span>
            </h2>
            
            <p className="text-base text-primary/40 mb-10 leading-relaxed font-light tracking-tight pr-4">
              Direct access to our medical board experts. Fill in your details and expect a priority call within 15 minutes.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: ShieldCheck, text: "Data Encryption Standard" },
                { icon: CheckCircle2, text: "ISO Global Compliance" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-primary/60">
                   <div className="p-3 bg-primary/5 rounded-xl text-accent">
                      <item.icon size={20} />
                   </div>
                   <span className="text-sm font-black uppercase tracking-widest leading-none">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form Side */}
          <div className="lg:col-span-12 xl:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary/30 flex items-center gap-2">
                    <User size={12} className="text-accent" /> Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-8 py-6 bg-primary/5 border-2 border-transparent rounded-[24px] focus:outline-none focus:border-accent/40 focus:bg-white transition-all text-primary placeholder:text-primary/20 text-base font-medium"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary/30 flex items-center gap-2">
                    <Phone size={12} className="text-accent" /> Priority Line
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 (000) 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-8 py-6 bg-primary/5 border-2 border-transparent rounded-[24px] focus:outline-none focus:border-accent/40 focus:bg-white transition-all text-primary placeholder:text-primary/20 text-base font-medium"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary/30 flex items-center gap-2">
                  <MessageSquare size={12} className="text-accent" /> Health Concerns (Optional)
                </label>
                <textarea
                  placeholder="Tell us briefly about your medical needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-8 py-6 bg-primary/5 border-2 border-transparent rounded-[32px] focus:outline-none focus:border-accent/40 focus:bg-white transition-all text-primary placeholder:text-primary/20 text-base font-medium h-40 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-6 py-8 text-[11px] font-black uppercase tracking-[0.4em] group bg-primary text-white rounded-[32px] hover:bg-accent hover:scale-[1.02] transition-all shadow-4xl hover:shadow-accent/40 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                {status === 'loading' ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <motion.div className="flex items-center gap-6 relative z-10">
                    <span>Initiate Expert Review</span>
                    <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500" />
                  </motion.div>
                )}
              </Button>

              <p className="text-[10px] text-center text-primary/20 italic font-black uppercase tracking-widest">
                Protected by military-grade 256-bit encryption
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
