import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const timeline = [
  { year: '1990s', titleMr: 'विद्यार्थी राजकारण', titleEn: 'Student Politics' },
  { year: '1999', titleMr: 'राष्ट्रवादी काँग्रेस प्रवेश', titleEn: 'Joined NCP' },
  { year: '2019', titleMr: 'उदगीरचे आमदार', titleEn: 'Elected MLA' },
  { year: '2019-22', titleMr: 'राज्यमंत्री', titleEn: 'Minister of State' },
  { year: '2023', titleMr: 'मंत्रिमंडळ सदस्य', titleEn: 'Cabinet Minister' },
  { year: '2024', titleMr: 'सेवा सुरू', titleEn: 'Service Continues' },
];

export default function About() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={sectionRef} className="bg-ivory py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label mb-4">
            {t('आमच्याबद्दल', 'About Us')}
          </div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-navy mb-6">
              {t('संजय बाबूराव बनसोडे', 'Sanjay Baburao Bansode')}
            </h2>

            {/* Designation Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                t('आमदार — उदगीर (SC)', 'MLA — Udgir (SC)'),
                t('राष्ट्रवादी काँग्रेस पक्ष', 'Nationalist Congress Party'),
                t('लातूर जिल्हा, महाराष्ट्र', 'Latur District, Maharashtra'),
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-1.5 border border-gold text-navy text-sm font-medium rounded-full"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Biography */}
            <div className="space-y-4 text-textPrimary leading-relaxed mb-10">
              <p className="text-lg">
                {t(
                  'संजय बाबूराव बनसोडे हे महाराष्ट्र राज्यातील एक प्रमुख राजकीय नेते आहेत. उदगीर (SC) मतदारसंघाचे आमदार म्हणून ते 2019 पासून निरंतर जनतेच्या सेवेत कार्यरत आहेत.',
                  'Sanjay Baburao Bansode is a prominent political leader in Maharashtra. As MLA of Udgir (SC) constituency, he has been continuously serving the people since 2019.'
                )}
              </p>
              <p>
                {t(
                  'त्यांचे शिक्षण डॉ. बाबासाहेब आंबेडकर मराठवाडा विद्यापीठाच्या देवगिरी महाविद्यालय, औरंगाबाद येथे बी.ए. पदवीपर्यंत झाले. शेती आणि व्यवसाय या पार्श्वभूमीवर राजकारणात आलेल्या संजय बनसोडे यांनी विद्यार्थी राजकारणातून प्रारंभ केला.',
                  'He holds a Bachelor of Arts degree from Deogiri College, Aurangabad, Dr. Babasaheb Ambedkar Marathwada University. Coming from an agriculture and business background, Sanjay Bansode entered politics through student activism.'
                )}
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card p-6">
                <GraduationCap className="w-8 h-8 text-gold mb-3" />
                <h4 className="font-displayMr font-semibold text-navy mb-1">
                  {t('शिक्षण', 'Education')}
                </h4>
                <p className="text-sm text-textSecondary">
                  {t('बी.ए. — देवगिरी महाविद्यालय, औरंगाबाद', 'B.A. — Deogiri College, Aurangabad')}
                </p>
                <p className="text-xs text-textSecondary mt-1">
                  {t('डॉ. बाबासाहेब आंबेडकर मराठवाडा विद्यापीठ', 'Dr. Babasaheb Ambedkar Marathwada University')}
                </p>
              </div>
              <div className="glass-card p-6">
                <Briefcase className="w-8 h-8 text-gold mb-3" />
                <h4 className="font-displayMr font-semibold text-navy mb-1">
                  {t('व्यावसायिक पार्श्वभूमी', 'Professional Background')}
                </h4>
                <p className="text-sm text-textSecondary">
                  {t('शेती | व्यवसाय', 'Agriculture | Business')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Portrait */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold rounded-full" />
              <img
                src="/images/sanjay-pheta.jpg"
                alt="Sanjay Bansode"
                className="w-full rounded-2xl shadow-cardHover ml-4"
                style={{ transform: 'rotate(-1deg)' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Political Timeline */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3 className="font-displayMr font-bold text-2xl text-navy mb-12 text-center">
            {t('राजकीय प्रवास', 'Political Journey')}
          </h3>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gold/30 -translate-y-1/2 hidden lg:block" />

            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="relative flex flex-col items-center text-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                >
                  {/* Node */}
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-gold mb-3 relative z-10 ${
                      i === timeline.length - 1 ? 'bg-gold animate-pulse-glow' : 'bg-ivory'
                    }`}
                  />
                  {/* Year */}
                  <span className="font-accent text-xl text-gold font-semibold mb-1">
                    {item.year}
                  </span>
                  {/* Title */}
                  <span className="text-sm text-textSecondary">
                    {t(item.titleMr, item.titleEn)}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
