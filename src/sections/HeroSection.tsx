import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { heroData } from '@/data/storeData';

export default function HeroSection() {
  const scrollToMission = () => {
    const element = document.querySelector('#mission');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Tranh Gạo Quê Hương"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-navy-deep/80" />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-transparent to-navy-deep" />
      </div>

      {/* Animated Background Pattern */}
      <div className="absolute inset-0 rice-pattern opacity-30" />
      
      {/* Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-gold/20 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gold/20 rounded-full blur-[100px]"
      />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Decorative Top Element */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-16 h-[1px] bg-gold-gradient" />
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="w-16 h-[1px] bg-gold-gradient" />
          </motion.div>

          {/* Main Title - Calligraphy Style */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4"
          >
            <span className="text-gold-gradient text-shadow-gold block">
              {heroData.title}
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8"
          >
            <span className="text-gold-gradient text-shadow-gold block">
              {heroData.subtitle}
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg sm:text-xl md:text-2xl text-cream/90 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-lg"
          >
            {heroData.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <Link
              to={heroData.ctaButton.link}
              className="btn-royal text-base sm:text-lg px-10 py-4"
            >
              {heroData.ctaButton.text}
            </Link>
            <Link
              to={heroData.secondaryButton.link}
              className="btn-royal-outline text-base sm:text-lg px-10 py-4"
            >
              {heroData.secondaryButton.text}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '5000+', label: 'Tác phẩm' },
              { value: '10+', label: 'Năm kinh nghiệm' },
              { value: '98%', label: 'Khách hàng hài lòng' },
              { value: '2 tỷ+', label: 'Quyên góp' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-gold-gradient font-serif text-3xl sm:text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-cream/70 font-body text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToMission}
        >
          <span className="text-cream/70 font-body text-xs tracking-widest uppercase">
            Khám phá
          </span>
          <ChevronDown className="w-5 h-5 text-gold" />
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-20 left-8 w-24 h-24 border-l-2 border-t-2 border-gold/30" />
      <div className="absolute top-20 right-8 w-24 h-24 border-r-2 border-t-2 border-gold/30" />
      <div className="absolute bottom-20 left-8 w-24 h-24 border-l-2 border-b-2 border-gold/30" />
      <div className="absolute bottom-20 right-8 w-24 h-24 border-r-2 border-b-2 border-gold/30" />
    </section>
  );
}
