import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Star, Sparkles } from 'lucide-react';
import { experiencePackages } from '@/data/storeData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 rice-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Decorative Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/3 -right-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gold-gradient" />
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="w-12 h-[1px] bg-gold-gradient" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Game & Trải Nghiệm
          </h2>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            Tham gia workshop độc đáo để tự tay tạo nên tác phẩm tranh gạo của riêng bạn.
            Phù hợp cho cá nhân, nhóm bạn và team building doanh nghiệp.
          </p>
        </motion.div>

        {/* Package Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {experiencePackages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={cardVariants}
              className={`relative group ${pkg.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gold-gradient text-navy-deep px-6 py-1.5 rounded-full font-serif text-sm font-semibold flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Phổ biến nhất
                  </div>
                </div>
              )}

              <div
                className={`h-full card-royal rounded-xl overflow-hidden ${
                  pkg.popular
                    ? 'border-gold/50 shadow-gold-lg'
                    : ''
                }`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
                  
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-navy-deep/90 backdrop-blur-sm border border-gold/30 px-4 py-2 rounded-lg">
                      <span className="text-gold-gradient font-serif text-xl font-bold">
                        {pkg.price}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-gold mb-2">
                    {pkg.title}
                  </h3>
                  <p className="text-cream/60 font-body text-sm mb-6">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-cream/80 font-body text-sm"
                      >
                        <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    to={`/workshop/${pkg.slug}`}
                    className={`w-full py-3 rounded-lg font-serif font-semibold tracking-wider uppercase transition-all duration-300 text-center block ${
                      pkg.popular
                        ? 'btn-royal'
                        : 'btn-royal-outline'
                    }`}
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="font-body text-cream/50 text-sm">
            * Cần đặt lịch trước ít nhất 3 ngày. Liên hệ để biết thêm chi tiết về gói Team Building tùy chỉnh.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
