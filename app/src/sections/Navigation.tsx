import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Navigation() {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { mr: 'मुख्यपृष्ठ', en: 'Home', href: '#hero' },
    { mr: 'माझ्याविषयी', en: 'About', href: '#about' },
    { mr: 'विकासकामे', en: 'Development', href: '#development' },
    { mr: 'मंत्रीपद', en: 'Ministry', href: '#ministry' },
    { mr: 'दृष्टीकोन', en: 'Vision', href: '#vision' },
    { mr: 'संपर्क', en: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[1000] px-6 lg:px-12 h-20 flex items-center justify-between"
        initial={{ y: -100 }}
        animate={{
          y: scrolled ? 0 : -100,
          backgroundColor: scrolled ? 'rgba(250, 248, 243, 0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          boxShadow: scrolled ? '0 4px 24px rgba(10, 22, 40, 0.08)' : 'none',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/images/ncp-logo.png" alt="NCP" className="w-10 h-10 object-contain" />
          <div>
            <div className={`font-displayMr font-semibold text-lg leading-tight ${scrolled ? 'text-navy' : 'text-ivory'}`}>
              {t('संजय बनसोडे', 'Sanjay Bansode')}
            </div>
            <div className={`text-xs ${scrolled ? 'text-textSecondary' : 'text-ivory/70'}`}>
              {t('उदगीर (SC) | आमदार', 'Udgir (SC) | MLA')}
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className={`text-sm font-medium transition-colors relative group ${
                scrolled ? 'text-navy' : 'text-ivory'
              }`}
            >
              {t(link.mr, link.en)}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div className="hidden sm:flex items-center bg-navy/10 rounded-full p-1">
            <button
              onClick={() => language !== 'mr' && toggleLanguage()}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                language === 'mr'
                  ? 'bg-ncpBlue text-white'
                  : scrolled
                  ? 'text-navy'
                  : 'text-ivory'
              }`}
            >
              मराठी
            </button>
            <button
              onClick={() => language !== 'en' && toggleLanguage()}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                language === 'en'
                  ? 'bg-ncpBlue text-white'
                  : scrolled
                  ? 'text-navy'
                  : 'text-ivory'
              }`}
            >
              English
            </button>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection('#contact')}
            className="hidden md:block btn-gold text-sm py-2.5 px-6"
          >
            {t('संपर्क करा', 'Contact')}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 ${scrolled ? 'text-navy' : 'text-ivory'}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-navy/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-ivory p-2"
            >
              <X size={28} />
            </button>
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-ivory text-2xl font-displayMr font-semibold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {t(link.mr, link.en)}
              </motion.button>
            ))}
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => { setMobileOpen(false); toggleLanguage(); }}
                className={`px-6 py-2 rounded-full text-sm font-medium ${
                  language === 'mr' ? 'bg-gold text-navy' : 'border border-ivory/30 text-ivory'
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => { setMobileOpen(false); toggleLanguage(); }}
                className={`px-6 py-2 rounded-full text-sm font-medium ${
                  language === 'en' ? 'bg-gold text-navy' : 'border border-ivory/30 text-ivory'
                }`}
              >
                English
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
