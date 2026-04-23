import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showAudioTip, setShowAudioTip] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const fade = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // 🎥 Autoplay + visibility control
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = async () => {
      try {
        video.muted = true;
        await video.play();
        setIsLoaded(true);
      } catch (e) {}
    };

    playVideo();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.muted = true;
          setIsMuted(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    const timer = setTimeout(() => setShowAudioTip(false), 4000);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  // 🔊 Toggle sound (restart video on unmute)
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.currentTime = 0;
      video.muted = false;
      video.play();
      setIsMuted(false);
      setShowAudioTip(false);
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* 🎥 VIDEO */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          ref={videoRef}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          loop
          muted
          playsInline
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* VERY LIGHT overlay (kept minimal) */}
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* 🔊 AUDIO CONTROL */}
      <div className="absolute bottom-8 right-6 md:right-12 z-20 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showAudioTip && isMuted && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10"
            >
              <p className="text-white text-[10px] tracking-widest uppercase">
                Tap for sound
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMute}
          className="w-12 h-12 flex items-center justify-center bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </motion.button>
      </div>

      {/* 👇 SCROLL INDICATOR */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <div className="w-[22px] h-[38px] rounded-full border border-white/20 flex justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-1 h-1 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}