import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Route, Droplets, Sparkles, Building2, Briefcase,
  GraduationCap, Heart, Trophy,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import CountUp from 'react-countup';

const stats = [
  { icon: Route, value: 150, suffix: '+ km', labelMr: 'रस्ते विकास', labelEn: 'Road Development', color: 'from-gold to-amber-400' },
  { icon: Droplets, value: 25, suffix: '+', labelMr: 'पाणीपुरवठा प्रकल्प', labelEn: 'Water Supply Projects', color: 'from-blue-400 to-blue-600' },
  { icon: Sparkles, value: 50, suffix: '+', labelMr: 'शौचालये', labelEn: 'Sanitation Facilities', color: 'from-green-400 to-green-600' },
  { icon: Building2, value: 100, suffix: '+ Cr', prefix: '\u20B9', labelMr: 'सार्वजनिक बांधकामे', labelEn: 'Public Works', color: 'from-purple-400 to-purple-600' },
];

const sectors = [
  { icon: Route, titleMr: 'रस्ते', titleEn: 'Roads', descMr: '150+ किमी रस्ते विकास', descEn: '150+ km road development', progress: 85, image: '/images/road-development.jpg' },
  { icon: Droplets, titleMr: 'पाणीपुरवठा', titleEn: 'Water Supply', descMr: '25+ जलकुंभ आणि पाइपलाइन', descEn: '25+ water tanks & pipelines', progress: 78, image: '/images/water-project.jpg' },
  { icon: Sparkles, titleMr: 'स्वच्छता', titleEn: 'Sanitation', descMr: '50+ शौचालये आणि स्वच्छता', descEn: '50+ toilets & sanitation', progress: 92, image: '/images/water-treatment.jpg' },
  { icon: Building2, titleMr: 'सार्वजनिक बांधकामे', titleEn: 'Public Works', descMr: 'सार्वजनिक इमारती आणि सुविधा', descEn: 'Public buildings & facilities', progress: 80, image: '/images/dam-infrastructure.jpg' },
  { icon: Briefcase, titleMr: 'रोजगार', titleEn: 'Employment', descMr: 'रोजगार हमी योजना', descEn: 'Employment guarantee schemes', progress: 70, image: '/images/farmers-working.jpg' },
  { icon: GraduationCap, titleMr: 'शिक्षण', titleEn: 'Education', descMr: 'शाळा आणि महाविद्यालये', descEn: 'Schools & colleges', progress: 88, image: '/images/students-education.jpg' },
  { icon: Heart, titleMr: 'तरुण कल्याण', titleEn: 'Youth Welfare', descMr: 'तरुणांसाठी कल्याणकारी योजना', descEn: 'Youth welfare schemes', progress: 75, image: '/images/youth-sports.jpg' },
  { icon: Trophy, titleMr: 'क्रीडा', titleEn: 'Sports', descMr: 'क्रीडा संकुल आणि सुविधा', descEn: 'Sports complexes & facilities', progress: 82, image: '/images/sports-stadium.jpg' },
];

export default function Development() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section id="development" ref={sectionRef} className="bg-navy py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label mb-4">
            {t('विकासाची वाटचाल', 'Development Journey')}
          </div>
          <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-ivory">
            {t('उदगीरचा विकास — एक नवीन दिशा', 'Udgir\'s Development — A New Direction')}
          </h2>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.labelEn}
              className="text-center p-6 rounded-2xl bg-navyLight border border-gold/20"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
            >
              <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
              <div className="font-accent text-5xl md:text-6xl text-gold font-semibold">
                {isInView ? (
                  <CountUp end={stat.value} duration={2.5} prefix={stat.prefix || ''} suffix={stat.suffix} />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <div className="text-silver mt-2 text-sm">
                {t(stat.labelMr, stat.labelEn)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before/After Slider */}
        <motion.div
          className="mb-20 rounded-2xl overflow-hidden relative select-none"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="relative h-[400px] cursor-ew-resize"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setSliderPos(((e.clientX - rect.left) / rect.width) * 100);
            }}
            onTouchMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const touch = e.touches[0];
              setSliderPos(((touch.clientX - rect.left) / rect.width) * 100);
            }}
          >
            {/* After Image */}
            <img src="/images/road-aerial.jpg" alt="After" className="absolute inset-0 w-full h-full object-cover" />
            {/* Before Image */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src="/images/road-development.jpg"
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: `${100 / (sliderPos / 100)}%`, maxWidth: 'none' }}
              />
            </div>
            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-premium">
                <span className="text-navy text-xs font-bold">↔</span>
              </div>
            </div>
            {/* Labels */}
            <div className="absolute top-4 left-4 bg-navy/80 text-ivory px-3 py-1 rounded-full text-sm">
              {t('आधी', 'Before')}
            </div>
            <div className="absolute top-4 right-4 bg-gold/90 text-navy px-3 py-1 rounded-full text-sm font-medium">
              {t('आता', 'After')}
            </div>
          </div>
        </motion.div>

        {/* Sector Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.titleEn}
              className="group relative bg-navyLight rounded-2xl p-6 border border-gold/20 hover:border-gold/60 transition-all duration-400 hover:-translate-y-1 overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
            >
              {/* Background Image on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                <img src={sector.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10">
                <sector.icon className="w-10 h-10 text-gold mb-4" />
                <h4 className="font-displayMr font-semibold text-xl text-ivory mb-2">
                  {t(sector.titleMr, sector.titleEn)}
                </h4>
                <p className="text-silver text-sm mb-4">
                  {t(sector.descMr, sector.descEn)}
                </p>
                {/* Progress Bar */}
                <div className="h-1.5 bg-navy rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold to-amber-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${sector.progress}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.8 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-gold text-xs mt-1 inline-block">{sector.progress}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
