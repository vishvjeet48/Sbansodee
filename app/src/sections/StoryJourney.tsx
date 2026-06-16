import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const chapters = [
  {
    num: '01',
    titleMr: 'मुळे',
    titleEn: 'Roots',
    year: '1990s',
    textMr: 'विद्यार्थी राजकारणातून सुरू झालेला प्रवास. डेोगिरी महाविद्यालय, औरंगाबादमध्ये शिकत असताना एनएसयूआयमध्ये सक्रिय सहभाग. तरुणाईच्या आवाजातून जनतेच्या समस्यांची जाणीव.',
    textEn: 'A journey that began through student politics. Active participation in NSUI while studying at Deogiri College, Aurangabad. Understanding people\'s issues through the voice of youth.',
    image: '/images/youth-education.jpg',
  },
  {
    num: '02',
    titleMr: 'जनसेवा',
    titleEn: 'Public Service',
    year: '1990s',
    textMr: 'भारतीय युवक काँग्रेसमध्ये सक्रिय कार्य. तरुणांच्या समस्यांसाठी लढा देणे, विद्यार्थ्यांच्या हक्कासाठी आवाज उठवणे. जनतेपर्यंत पोहोचण्याची सुरुवात.',
    textEn: 'Active work in Indian Youth Congress. Fighting for youth issues, raising voice for student rights. The beginning of reaching out to the people.',
    image: '/images/with-people.jpg',
  },
  {
    num: '03',
    titleMr: 'राष्ट्रवादी काँग्रेस',
    titleEn: 'NCP Leadership',
    year: '1999',
    textMr: 'राष्ट्रवादी काँग्रेस पक्षाच्या स्थापनेनंतर लातूर जिल्ह्यातील प्रमुख नेते म्हणून उदयास आले. पक्षवाढीसाठी अथक प्रयत्न आणि जनतेशी घट्ट नाते.',
    textEn: 'Rose as a major leader in Latur district after the formation of NCP. Tireless efforts for party growth and strong bonds with the people.',
    image: '/images/sanjay-pheta.jpg',
  },
  {
    num: '04',
    titleMr: 'विधानसभा',
    titleEn: 'Legislative Success',
    year: '2019',
    textMr: '2019 मध्ये उदगीर (SC) मतदारसंघातून विधानसभेवर निवडून गेले. 1,25,000+ मतांवर विजय — हा जनतेच्या विश्वासाचा विजय होता.',
    textEn: 'Elected to the Legislative Assembly from Udgir (SC) constituency in 2019. Victory with 125,000+ votes — a victory of people\'s trust.',
    image: '/images/vidhan-bhavan.jpg',
  },
  {
    num: '05',
    titleMr: 'मंत्रीपद',
    titleEn: 'Ministerial Leadership',
    year: '2019 — 2024',
    textMr: '2019-2022: राज्यमंत्री. 2023-2024: कॅबिनेट मंत्री — क्रीडा व तरुण कल्याण, बंदरे विकास. महाराष्ट्राच्या विकासात सक्रिय सहभाग.',
    textEn: '2019-2022: Minister of State. 2023-2024: Cabinet Minister — Sports & Youth Welfare, Ports Development. Active participation in Maharashtra\'s development.',
    image: '/images/vidhan-sabha.jpg',
  },
  {
    num: '06',
    titleMr: 'भविष्याची दिशा',
    titleEn: 'Future Vision',
    year: '2024 — 2035',
    textMr: 'उदगीरच्या संपूर्ण विकासाचा दृष्टीकोन. स्मार्ट पायाभूत सुविधा, शिक्षण उत्कर्ष, तरुणांसाठी नव्या संधी. जनतेच्या सेवेत निरंतर कार्यरत.',
    textEn: 'A vision for the holistic development of Udgir. Smart infrastructure, education excellence, new opportunities for youth. Continuously serving the people.',
    image: '/images/vision-2035.jpg',
  },
];

export default function StoryJourney() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-navy">
      {/* Section Header */}
      <div className="py-20 px-6 lg:px-12 text-center">
        <div className="section-label justify-center mb-4">
          {t('प्रवास', 'The Journey')}
        </div>
        <h2 className="font-displayMr font-bold text-4xl md:text-5xl text-ivory">
          {t('जनतेच्या सेवेतून नेतृत्वाकडे', 'From Public Service to Leadership')}
        </h2>
      </div>

      {/* Chapters */}
      <div className="pb-20">
        {chapters.map((chapter, i) => (
          <ChapterCard key={chapter.num} chapter={chapter} index={i} />
        ))}
      </div>
    </section>
  );
}

function ChapterCard({ chapter, index }: { chapter: typeof chapters[0]; index: number }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative min-h-[80vh] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={chapter.image}
          alt={chapter.titleEn}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className={`flex flex-col lg:flex-row items-center gap-12 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          {/* Number & Title */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: isEven ? -60 : 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="font-accent text-[180px] md:text-[240px] leading-none text-gold/10 absolute -top-10 select-none">
              {chapter.num}
            </div>
            <div className="relative">
              <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold rounded-full text-sm font-medium mb-4">
                {chapter.year}
              </span>
              <h3 className="font-displayMr font-bold text-4xl md:text-5xl text-ivory mb-6">
                {t(chapter.titleMr, chapter.titleEn)}
              </h3>
              <p className="text-ivory/80 text-lg leading-relaxed max-w-lg">
                {t(chapter.textMr, chapter.textEn)}
              </p>
            </div>
          </motion.div>

          {/* Visual Accent */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-gold/30 flex items-center justify-center">
                <div className="w-48 h-48 md:w-60 md:h-60 rounded-full border border-gold/50 flex items-center justify-center">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="font-accent text-5xl md:text-6xl text-gold">{chapter.num}</span>
                  </div>
                </div>
              </div>
              {/* Decorative dots */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-gold/50 rounded-full"
                  style={{
                    top: `${50 + 45 * Math.sin((i * 45 - 90) * Math.PI / 180)}%`,
                    left: `${50 + 45 * Math.cos((i * 45 - 90) * Math.PI / 180)}%`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
