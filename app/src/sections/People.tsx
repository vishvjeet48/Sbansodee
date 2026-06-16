import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const peopleCategories = [
  {
    nameMr: 'शेतकरी',
    nameEn: 'Farmers',
    image: '/images/farmer-wheat.jpg',
    quoteMr: '"आमच्या शेतकऱ्यांसाठी नेहमी उपलब्ध राहणारे नेते"',
    quoteEn: '"A leader who is always available for our farmers"',
  },
  {
    nameMr: 'विद्यार्थी',
    nameEn: 'Students',
    image: '/images/students-education.jpg',
    quoteMr: '"शिक्षणाच्या विकासासाठी कटिबद्ध नेते"',
    quoteEn: '"A leader committed to educational development"',
  },
  {
    nameMr: 'महिला',
    nameEn: 'Women',
    image: '/images/women-empowerment.jpg',
    quoteMr: '"महिला सशक्तीकरणाचे प्र bore"',
    quoteEn: '"A true champion of women empowerment"',
  },
  {
    nameMr: 'तरुण',
    nameEn: 'Youth',
    image: '/images/youth-sports.jpg',
    quoteMr: '"तरुणाईच्या स्वप्नांना पंख देणारे नेते"',
    quoteEn: '"A leader who gives wings to youth dreams"',
  },
  {
    nameMr: 'उद्योजक',
    nameEn: 'Entrepreneurs',
    image: '/images/road-development.jpg',
    quoteMr: '"उद्योजकतेला प्रोत्साहन देणारे नेते"',
    quoteEn: '"A leader who encourages entrepreneurship"',
  },
  {
    nameMr: 'वयोवृद्ध',
    nameEn: 'Senior Citizens',
    image: '/images/with-people.jpg',
    quoteMr: '"ज्येष्ठ नागरिकांचा आदर करणारे नेते"',
    quoteEn: '"A leader who respects senior citizens"',
  },
];

const testimonials = [
  { textMr: 'संजय बनसोडे यांनी उदगीरमध्ये अफाट विकास केला आहे.', textEn: 'Sanjay Bansode has brought tremendous development to Udgir.' },
  { textMr: 'एक प्रामाणिक आणि मेहनती नेते.', textEn: 'An honest and hardworking leader.' },
  { textMr: 'जनतेच्या समस्यांची त्वरित दखल घेतात.', textEn: 'They promptly address people\'s problems.' },
  { textMr: 'उदगीरच्या तरुणाईसाठी उत्तम काम.', textEn: 'Excellent work for Udgir\'s youth.' },
  { textMr: 'शेतकऱ्यांच्या हक्कासाठी लढणारे नेते.', textEn: 'A leader who fights for farmers\' rights.' },
];

export default function People() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="bg-navy py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label justify-center mb-4">
            {t('जनतेचा विश्वास', 'People\'s Trust')}
          </div>
          <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-ivory mb-4">
            {t('उदगीरची जनता — माझे कुटुंब', 'People of Udgir — My Family')}
          </h2>
          <p className="text-ivory/70 text-lg max-w-2xl mx-auto">
            {t(
              'प्रत्येक घर, प्रत्येक चेहरा, प्रत्येक स्वप्न — यासाठीच आमचे कार्य',
              'Every home, every face, every dream — this is why we work'
            )}
          </p>
        </motion.div>

        {/* People Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {peopleCategories.map((person, i) => (
            <motion.div
              key={person.nameEn}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5]"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <img
                src={person.image}
                alt={person.nameEn}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-displayMr font-bold text-2xl text-ivory mb-2">
                  {t(person.nameMr, person.nameEn)}
                </h3>
                <p className="text-ivory/80 text-sm italic opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t(person.quoteMr, person.quoteEn)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Marquee */}
        <motion.div
          className="relative overflow-hidden py-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-navy to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-navy to-transparent z-10" />

          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((testimonial, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-6 px-8 py-4 bg-navyLight/50 border border-gold/20 rounded-full"
              >
                <p className="text-ivory/90 text-lg italic whitespace-nowrap font-accent">
                  {t(testimonial.textMr, testimonial.textEn)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
