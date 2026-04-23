import { motion } from 'motion/react';
import { 
  HeartPulse, 
  Stethoscope, 
  Dna, 
  Activity, 
  ShieldCheck, 
  Microscope,
  Baby,
  BrainCircuit,
  Cross
} from 'lucide-react';

const iconMap = {
  HeartPulse,
  Stethoscope,
  Dna,
  Activity,
  ShieldCheck,
  Microscope,
  Baby,
  BrainCircuit,
  Cross
};

export default function FloatingIcons({ icons = ['HeartPulse', 'Stethoscope', 'Dna'], count = 6 }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => {
        const IconName = icons[i % icons.length];
        const IconComponent = iconMap[IconName] || HeartPulse;
        
        // Random positions and delays
        const top = Math.random() * 80 + 10;
        const left = Math.random() * 80 + 10;
        const delay = Math.random() * 5;
        const duration = 5 + Math.random() * 10;
        const size = 20 + Math.random() * 80;
        
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{ 
              opacity: [0, 0.08, 0],
              y: [-20, 20, -20],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut"
            }}
            style={{
              position: 'absolute',
              top: `${top}%`,
              left: `${left}%`,
            }}
            className="text-accent"
          >
            <IconComponent size={size} strokeWidth={1} />
          </motion.div>
        );
      })}
    </div>
  );
}
