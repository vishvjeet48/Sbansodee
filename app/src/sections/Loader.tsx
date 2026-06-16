import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const { language } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);
  const [exit, setExit] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const words = language === 'mr'
    ? ['जनसेवा', 'विकास', 'विश्वास']
    : ['Public Service', 'Development', 'Trust'];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 1000);

    const timer = setTimeout(() => {
      setExit(true);
      setTimeout(onComplete, 600);
    }, 3500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(wordInterval);
      clearTimeout(timer);
    };
  }, [onComplete, words.length]);

  // Generate floating particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 2,
    size: 2 + Math.random() * 4,
  }));

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#0A1628' }}
          exit={{ scale: 1.2, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Floating Particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: `rgba(201, 162, 39, ${0.3 + Math.random() * 0.3})`,
              }}
              initial={{ y: '100vh', opacity: 0 }}
              animate={{
                y: '-10vh',
                opacity: [0, 0.6, 0.3, 0],
                x: [0, Math.random() * 40 - 20, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Maharashtra Outline SVG */}
          <motion.svg
            width="200"
            height="240"
            viewBox="0 0 200 240"
            fill="none"
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.path
              d="M100 10 L140 30 L160 60 L155 100 L165 130 L160 160 L170 190 L150 210 L120 220 L100 230 L80 220 L50 210 L40 180 L35 150 L45 120 L40 90 L50 60 L70 35 Z"
              stroke="#C9A227"
              strokeWidth="2"
              fill="rgba(201,162,39,0.05)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </motion.svg>

          {/* NCP Clock Motif */}
          <motion.div
            className="absolute mb-8"
            style={{ marginTop: '-20px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="26" stroke="#C9A227" strokeWidth="2" fill="rgba(201,162,39,0.1)" />
              <circle cx="30" cy="30" r="3" fill="#C9A227" />
              {[...Array(12)].map((_, i) => (
                <circle
                  key={i}
                  cx={30 + 22 * Math.cos((i * 30 - 90) * Math.PI / 180)}
                  cy={30 + 22 * Math.sin((i * 30 - 90) * Math.PI / 180)}
                  r="1.5"
                  fill="#C9A227"
                />
              ))}
              <line x1="30" y1="30" x2="30" y2="14" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" />
              <line x1="30" y1="30" x2="42" y2="30" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Loading Text */}
          <div className="h-12 flex items-center justify-center mb-8">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentWord}
                className="font-displayMr text-2xl font-bold text-ivory"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {words[currentWord]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Pulsing Dots */}
          <div className="flex gap-2 mb-12">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-gold"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-64 h-0.5 bg-navyLight rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gold rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
