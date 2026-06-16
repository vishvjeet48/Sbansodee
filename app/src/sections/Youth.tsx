import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, BookOpen, Briefcase, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import CountUp from 'react-countup';

const youthStats = [
  { icon: Trophy, value: 15, suffix: '+', labelMr: 'क्रीडा संकुल', labelEn: 'Sports Complexes' },
  { icon: Briefcase, value: 50000, suffix: '+', labelMr: 'तरुणांना रोजगार', labelEn: 'Youth Employed' },
  { icon: BookOpen, value: 200, suffix: '+', labelMr: 'कौशल्य विकास कार्यशाळा', labelEn: 'Skill Workshops' },
  { icon: Zap, value: 10, suffix: '+', labelMr: 'आंतरराष्ट्रीय स्पर्धा', labelEn: 'International Events' },
];

const programs = [
  {
    titleMr: 'क्रीडा विकास',
    titleEn: 'Sports Development',
    descMr: 'आधुनिक क्रीडा संकुलांची निर्मिती, आंतरराष्ट्रीय स्पर्धांचे आयोजन, तरुण खेळाडूंना प्रोत्साहन.',
    descEn: 'Modern sports complexes, international competitions, encouraging young athletes.',
    image: '/images/sports-stadium.jpg',
  },
  {
    titleMr: 'कौशल्य विकास',
    titleEn: 'Skill Development',
    descMr: 'व्यावसायिक प्रशिक्षण, रोजगारक्षमता वाढवणारे कार्यक्रम, डिजिटल साक्षरता.',
    descEn: 'Vocational training, employability programs, digital literacy.',
    image: '/images/youth-education.jpg',
  },
  {
    titleMr: 'रोजगार संधी',
    titleEn: 'Employment Opportunities',
    descMr: 'मेगा रोजगार मेळावे, स्वयंरोजगार प्रोत्साहन, स्टार्टअप सहाय्य.',
    descEn: 'Mega job fairs, self-employment encouragement, startup support.',
    image: '/images/with-people.jpg',
  },
];

export default function Youth() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A1628, #1A2D4A)',
        clipPath: 'polygon(0 3%, 100% 0, 100% 100%, 0 97%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label mb-4">
            {t('तरुणाईचे सशक्तीकरण', 'Youth Empowerment')}
          </div>
          <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-ivory">
            {t('तरुणाईसाठी — नव्या संधी', 'New Opportunities for Youth')}
          </h2>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 p-6 rounded-2xl"
          style={{ backgroundColor: 'rgba(0, 85, 164, 0.3)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {youthStats.map((stat, i) => (
            <div key={stat.labelEn} className="text-center p-4">
              <stat.icon className="w-8 h-8 text-gold mx-auto mb-2" />
              <div className="font-accent text-4xl md:text-5xl text-gold font-semibold">
                {isInView ? (
                  <CountUp end={stat.value} duration={1.5} suffix={stat.suffix} separator="," />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <div className="text-ivory/70 text-sm mt-1">
                {t(stat.labelMr, stat.labelEn)}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Program Cards */}
        <div className="space-y-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.titleEn}
              className="group flex flex-col lg:flex-row bg-navyLight/50 rounded-2xl overflow-hidden border border-gold/10 hover:border-gold/30 transition-all"
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
            >
              {/* Image */}
              <div className={`lg:w-2/5 h-64 lg:h-auto overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={program.image}
                  alt={program.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className={`lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                style={{ borderLeft: i % 2 === 0 ? '4px solid #C9A227' : 'none', borderRight: i % 2 === 1 ? '4px solid #C9A227' : 'none' }}
              >
                <h3 className="font-displayMr font-bold text-2xl lg:text-3xl text-ivory mb-4">
                  {t(program.titleMr, program.titleEn)}
                </h3>
                <p className="text-ivory/70 text-lg leading-relaxed">
                  {t(program.descMr, program.descEn)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
