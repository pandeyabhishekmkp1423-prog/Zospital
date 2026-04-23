import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Doctors', href: '#doctors' },
  { name: 'FAQ', href: '#faq' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full flex justify-center z-[100] pointer-events-none p-4 md:p-6">
      <motion.header
        initial={false}
        animate={{
          width: isScrolled ? "100%" : "100%",
          maxWidth: isScrolled ? "1100px" : "1600px",
          height: isScrolled ? "72px" : "96px",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`
          flex items-center justify-between pointer-events-auto 
          px-6 md:px-10 rounded-full transition-all duration-500
          ${
            isScrolled
              ? 'bg-white/70 backdrop-blur-xl border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.12)]'
              : 'bg-transparent'
          }
        `}
      >
        <nav className="w-full flex items-center justify-between">

          {/* 🔥 LOGO (smooth scaling) */}
          <a href="/" className="flex-shrink-0">
            <motion.img
              src="/logo.png"
              alt="Zospital"
              className="object-contain"
              animate={{
                height: isScrolled ? 40 : 64,
              }}
              transition={{ duration: 0.4 }}
            />
          </a>

          {/* 🔗 NAV LINKS */}
          <div className="hidden md:flex items-center gap-10 lg:gap-14">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ y: -2 }}
                className={`
                  relative text-[11px] font-semibold uppercase tracking-[0.35em] transition
                  ${
                    isScrolled
                      ? 'text-primary/70 hover:text-accent'
                      : 'text-white/80 hover:text-white'
                  }
                `}
              >
                {link.name}

                {/* underline animation */}
                <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}

            {/* 🚀 CTA BUTTON */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() =>
                  document
                    .getElementById('book')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className={`
                  text-[10px] font-bold uppercase tracking-[0.3em] rounded-full px-8 py-3 transition-all duration-500
                  ${
                    isScrolled
                      ? 'bg-accent text-white shadow-lg shadow-accent/20 hover:bg-primary'
                      : 'bg-blue text-primary shadow-xl hover:bg-accent hover:text-white'
                  }
                `}
              >
                Book Now
              </Button>
            </motion.div>
          </div>

          {/* 📱 MOBILE BUTTON */}
          <button
            className={`md:hidden p-3 rounded-full transition ${
              isScrolled
                ? 'bg-black/5 border border-black/10 text-black'
                : 'bg-white/10 border border-white/20 text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* 📱 MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-x-5 top-24 z-50 md:hidden bg-white/90 backdrop-blur-2xl border border-white/40 rounded-[2rem] shadow-2xl p-8 flex flex-col items-center gap-8"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold uppercase tracking-[0.4em] text-primary/80"
                >
                  {link.name}
                </a>
              ))}

              <Button className="w-full py-4 bg-accent text-white rounded-xl font-bold uppercase tracking-[0.3em] text-[11px]">
                Book Appointment
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}