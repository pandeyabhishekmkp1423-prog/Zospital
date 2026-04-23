import { motion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import Button from './ui/Button';
import { HeartPulse, Stethoscope, Activity } from 'lucide-react';

export default function Intro() {
  return (
    <SectionWrapper id="intro" className="bg-white py-20 md:py-28 relative overflow-hidden">

      {/* 🔹 Subtle Floating Icons (controlled, low opacity) */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 opacity-[0.04]"
        >
          <HeartPulse size={120} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-20 right-10 opacity-[0.04]"
        >
          <Stethoscope size={140} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/2 right-1/4 opacity-[0.03]"
        >
          <Activity size={100} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* 🔹 Top Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-10" />

        {/* 🔹 Label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="block text-xs font-semibold tracking-[0.35em] uppercase text-gray-400 mb-6"
        >
          About Zospital
        </motion.span>

        {/* 🔹 Main Grid */}
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-semibold text-primary leading-tight tracking-tight">
              Precision Healthcare,
              <br />
              <span className="text-accent">Delivered with Intelligence</span>
            </h2>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed max-w-lg">
              Zospital enables seamless access to verified medical professionals, combining 
              clinical expertise with intelligent coordination to ensure faster diagnosis, 
              better treatment decisions, and a consistent patient experience.
            </p>

            {/* 🔹 Divider */}
            <div className="mt-8 h-px w-full bg-gray-200" />

            {/* 🔹 Stats */}
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <h4 className="text-xl font-semibold text-primary">50K+</h4>
                <p className="text-xs text-gray-500 mt-1">Patients Served</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary">650+</h4>
                <p className="text-xs text-gray-500 mt-1">Doctors</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary">100+</h4>
                <p className="text-xs text-gray-500 mt-1">Clinics</p>
              </div>
            </div>

            {/* 🔹 CTA */}
            <div className="mt-10">
              <Button
                onClick={() =>
                  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 bg-primary text-white rounded-md text-sm font-semibold tracking-wide hover:bg-accent transition"
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <img
                src="/about-image.jpg"
                alt="Healthcare"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />
            </div>

            {/* Info Card */}
            <div className="absolute bottom-6 left-6 bg-white border border-gray-200 shadow-md rounded-lg px-5 py-4">
              <p className="text-xs text-gray-500">Verified Network</p>
              <p className="text-lg font-semibold text-primary">
                Trusted Medical Professionals
              </p>
            </div>
          </motion.div>

        </div>

        {/* 🔹 Bottom Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mt-16" />

      </div>
    </SectionWrapper>
  );
}