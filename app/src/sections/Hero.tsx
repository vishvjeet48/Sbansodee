import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, TrendingUp, Users, ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

export default function Hero() {
  const { t } = useLanguage();
  const [countersRef, countersInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const bg = heroRef.current.querySelector('.hero-bg') as HTMLElement;
      const portrait = heroRef.current.querySelector('.hero-portrait') as HTMLElement;
      if (bg) bg.style.transform = `translateY(${scrollY * 0.3}px)`;
      if (portrait) portrait.style.transform = `translateY(${scrollY * -0.2}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: Calendar, value: 2019, suffix: '', labelMr: 'आमदार पदापासून', labelEn: 'MLA Since' },
    { icon: Award, value: 3, suffix: '', labelMr: 'मंत्रीपदे', labelEn: 'Ministerial Portfolios' },
    { icon: TrendingUp, value: 50, suffix: '+', labelMr: 'विकास उपक्रम', labelEn: 'Development Initiatives' },
    { icon: Users, value: 100, suffix: '+', labelMr: 'जनसंपर्क कार्यक्रम', labelEn: 'Outreach Programs' },
  ];

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="hero-bg absolute inset-0 z-0">
        <img
          src="/images/udgir-aerial.jpg"
          alt="Udgir"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.7) 40%, rgba(10,22,40,0.3) 70%, transparent 100%)',
          }}
        />
      </div>

      {/* NCP Clock Watermark */}
      <motion.div
        className="absolute top-20 right-10 opacity-[0.04] z-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="180" stroke="#C9A227" strokeWidth="3" />
          <circle cx="200" cy="200" r="20" fill="#C9A227" />
          {[...Array(12)].map((_, i) => (
            <circle
              key={i}
              cx={200 + 150 * Math.cos((i * 30 - 90) * Math.PI / 180)}
              cy={200 + 150 * Math.sin((i * 30 - 90) * Math.PI / 180)}
              r="8"
              fill="#C9A227"
            />
          ))}
          <line x1="200" y1="200" x2="200" y2="60" stroke="#C9A227" strokeWidth="6" strokeLinecap="round" />
          <line x1="200" y1="200" x2="300" y2="200" stroke="#C9A227" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-32 flex items-center">
        <div className="flex-1 max-w-2xl">
          {/* Headline */}
          <motion.h1
            className="font-displayMr font-extrabold text-5xl md:text-6xl lg:text-7xl text-ivory leading-tight"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
          >
            {t('जनतेच्या विश्वासाचे नेतृत्व', 'Leadership Built on People\'s Trust')}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-6 text-lg md:text-xl text-ivory/85 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {t(
              'उदगीरच्या विकासासाठी समर्पित, जनतेच्या सेवेसाठी कटिबद्ध',
              'Dedicated to Udgir\'s Development, Committed to Public Service'
            )}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <button onClick={() => scrollTo('#about')} className="btn-gold">
              {t('माझ्याविषयी', 'About Me')}
              <ArrowRight size={18} />
            </button>
            <button onClick={() => scrollTo('#development')} className="btn-outline">
              {t('विकासकामे', 'Development')}
            </button>
            <button onClick={() => scrollTo('#contact')} className="btn-outline">
              {t('संपर्क करा', 'Contact')}
            </button>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          className="hero-portrait hidden lg:block absolute right-12 bottom-0 w-[42%] max-w-lg"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img
            src="/images/hero-portrait.jpg"
            alt="Sanjay Bansode"
            className="w-full h-auto object-contain"
            style={{
              borderRadius: '16px 16px 0 0',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              maxHeight: '75vh',
            }}
          />
        </motion.div>
      </div>

      {/* Floating Achievement Counters */}
      <motion.div
        ref={countersRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-wrap justify-center gap-4 lg:gap-6 px-4"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.labelEn}
            className="glass-card px-6 py-4 flex flex-col items-center min-w-[140px]"
            style={{ borderTop: '3px solid #C9A227' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 + i * 0.15 }}
          >
            <stat.icon className="w-5 h-5 text-gold mb-2" />
            <div className="font-accent text-4xl text-navy font-semibold">
              {countersInView ? (
                <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
              ) : (
                `0${stat.suffix}`
              )}
            </div>
            <div className="text-xs text-textSecondary mt-1 text-center">
              {t(stat.labelMr, stat.labelEn)}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-ivory/60 text-xs tracking-widest uppercase">
          {t('स्क्रोल करा', 'Scroll')}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
