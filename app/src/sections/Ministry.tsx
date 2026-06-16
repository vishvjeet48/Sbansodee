import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Trophy, Anchor, TreePine, Droplets, HardHat,
  Users, Home, Landmark,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const portfolios = [
  {
    icon: Trophy,
    titleMr: 'क्रीडा व तरुण कल्याण',
    titleEn: 'Sports & Youth Welfare',
    descMr: 'तरुण पिढीसाठी क्रीडा संकुल, प्रशिक्षण केंद्रे आणि आंतरराष्ट्रीय स्पर्धांचे आयोजन.',
    descEn: 'Sports complexes, training centers, and international competitions for the youth.',
    image: '/images/youth-sports.jpg',
    achievementsMr: ['4 नवीन स्टेडिया', '10+ क्रीडा संकुल'],
    achievementsEn: ['4 New Stadiums', '10+ Sports Complexes'],
  },
  {
    icon: Anchor,
    titleMr: 'बंदरे विकास',
    titleEn: 'Ports Development',
    descMr: 'महाराष्ट्राच्या किनारपट्टीच्या विकासासाठी बंदर infrastructural सुधारणा.',
    descEn: 'Port infrastructure improvements for Maharashtra\'s coastal development.',
    image: '/images/mumbai-night.jpg',
    achievementsMr: ['शिवाजी महाराज स्मारक', 'पोर्ट इन्फ्रास्ट्रक्चर'],
    achievementsEn: ['Shivaji Maharaj Memorial', 'Port Infrastructure'],
  },
  {
    icon: TreePine,
    titleMr: 'पर्यावरण',
    titleEn: 'Environment',
    descMr: 'हरित महाराष्ट्र अभियान, नदी स्वच्छता आणि पर्यावरण संवर्धनाचे उपक्रम.',
    descEn: 'Green Maharashtra campaign, river cleanliness, and environmental conservation.',
    image: '/images/marathwada-landscape.jpg',
    achievementsMr: ['हरित महाराष्ट्र', 'नदी स्वच्छता'],
    achievementsEn: ['Green Maharashtra', 'River Cleanliness'],
  },
  {
    icon: Droplets,
    titleMr: 'पाणीपुरवठा व स्वच्छता',
    titleEn: 'Water Supply & Sanitation',
    descMr: 'प्रत्येक घराला नळजोड पाणीपुरवठा आणि स्वच्छ भारत अभियानाची अंमलबजावणी.',
    descEn: 'Tap water supply for every home and Swachh Bharat Abhiyan implementation.',
    image: '/images/water-project.jpg',
    achievementsMr: ['25+ जलकुंभ', 'स्वच्छ भारत अभियान'],
    achievementsEn: ['25+ Water Tanks', 'Swachh Bharat Abhiyan'],
  },
  {
    icon: HardHat,
    titleMr: 'सार्वजनिक बांधकामे',
    titleEn: 'Public Works',
    descMr: 'रस्ते, पूल आणि पायाभूत सुविधांच्या माध्यमातून प्रादेशिक विकास.',
    descEn: 'Regional development through roads, bridges, and infrastructure.',
    image: '/images/dam-infrastructure.jpg',
    achievementsMr: ['150+ km रस्ते', '3 पूल'],
    achievementsEn: ['150+ km Roads', '3 Bridges'],
  },
  {
    icon: Users,
    titleMr: 'रोजगार हमी',
    titleEn: 'Employment Guarantee',
    descMr: 'मनरेगा आणि इतर रोजगार हमी योजनांच्या माध्यमातून रोजगार निर्मिती.',
    descEn: 'Job creation through MGNREGA and other employment guarantee schemes.',
    image: '/images/farmers-working.jpg',
    achievementsMr: ['50,000+ रोजगार', 'मनरेगा विस्तार'],
    achievementsEn: ['50,000+ Jobs', 'MGNREGA Expansion'],
  },
  {
    icon: Home,
    titleMr: 'भूकंप पुनर्वसन',
    titleEn: 'Earthquake Rehabilitation',
    descMr: 'भूकंपग्रस्त भागात पुनर्वसन आणि पायाभूत सुविधांची पुनर्बांधणी.',
    descEn: 'Rehabilitation in earthquake-affected areas and infrastructure reconstruction.',
    image: '/images/udgir-fort-main.jpg',
    achievementsMr: ['500+ घरे पुनर्बांधणी', 'पायाभूत सुविधा'],
    achievementsEn: ['500+ Homes Rebuilt', 'Infrastructure'],
  },
  {
    icon: Landmark,
    titleMr: 'विधानमंडळ कामकाज',
    titleEn: 'Parliamentary Affairs',
    descMr: 'विधानसभेत जनतेच्या प्रश्नांवर ठोस भूमिका आणि कायदेशीर सुधारणा.',
    descEn: 'Strong stance on people\'s issues in the Assembly and legislative reforms.',
    image: '/images/vidhan-bhavan.jpg',
    achievementsMr: ['25+ अधिवेशने', 'कायदेशीर सुधारणा'],
    achievementsEn: ['25+ Sessions', 'Legal Reforms'],
  },
];

export default function Ministry() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="ministry" ref={sectionRef} className="bg-ivory py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle NCP Clock Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='40' stroke='%23C9A227' stroke-width='1' fill='none'/%3E%3Ccircle cx='50' cy='50' r='5' fill='%23C9A227'/%3E%3C/svg%3E")`,
        backgroundSize: '150px 150px',
      }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label mb-4">
            {t('मंत्रीपदाचे कार्य', 'Ministerial Work')}
          </div>
          <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-navy">
            {t('मंत्रीपदातून महाराष्ट्राची सेवा', 'Serving Maharashtra as Minister')}
          </h2>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {portfolios.map((portfolio, i) => (
            <motion.div
              key={portfolio.titleEn}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-cardHover transition-all duration-400 hover:-translate-y-1"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
            >
              {/* Image */}
              <div className="h-56 overflow-hidden relative">
                <img
                  src={portfolio.image}
                  alt={portfolio.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 relative">
                {/* Icon */}
                <div className="absolute -top-8 left-6 w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform">
                  <portfolio.icon className="w-7 h-7 text-navy" />
                </div>

                <h3 className="font-displayMr font-bold text-2xl text-navy mt-4 mb-2">
                  {t(portfolio.titleMr, portfolio.titleEn)}
                </h3>
                <p className="text-textSecondary text-sm leading-relaxed mb-4">
                  {t(portfolio.descMr, portfolio.descEn)}
                </p>

                {/* Achievement Tags */}
                <div className="flex flex-wrap gap-2">
                  {(language === 'mr' ? portfolio.achievementsMr : portfolio.achievementsEn).map((ach) => (
                    <span
                      key={ach}
                      className="px-3 py-1 bg-gold/10 text-gold text-xs font-medium rounded-full"
                    >
                      {ach}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
