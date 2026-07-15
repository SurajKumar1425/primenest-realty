import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal-dark"
        >
          <div className="text-center">
            {/* Elegant Monogram */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold-accent/40 bg-luxury-gray/80"
            >
              <span className="font-serif text-3xl font-light tracking-widest text-gold-accent">PM</span>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-3xl tracking-[0.3em] uppercase text-white md:text-4xl"
            >
              PRIME<span className="text-gold-accent">NEST</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-3 font-sans text-xs tracking-[0.4em] uppercase text-gray-400"
            >
              REALTY &bull; SIGNATURE LIVING
            </motion.p>

            {/* Shimmer loading bar */}
            <div className="mx-auto mt-8 h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-gold-accent to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
