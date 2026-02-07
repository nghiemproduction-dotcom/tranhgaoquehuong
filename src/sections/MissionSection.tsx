import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, HandHeart, Users, TrendingUp } from 'lucide-react';
import { missionData } from '@/data/storeData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const stats = [
  { icon: TrendingUp, value: missionData.stats[0].value, label: missionData.stats[0].label },
  { icon: Heart, value: missionData.stats[1].value, label: missionData.stats[1].label },
  { icon: Users, value: missionData.stats[2].value, label: missionData.stats[2].label },
  { icon: HandHeart, value: missionData.stats[3].value, label: missionData.stats[3].label },
];

export default function MissionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="mission" className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 rice-pattern opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-light/50 to-navy-deep" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gold-gradient" />
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Về Chúng Tôi
            </span>
            <div className="w-12 h-[1px] bg-gold-gradient" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
            {missionData.title}
          </h2>
          
          <p className="text-gold-muted font-serif text-xl sm:text-2xl italic mb-8">
            {missionData.subtitle}
          </p>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            {missionData.description}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-24"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="card-royal p-6 lg:p-8 text-center group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                <stat.icon className="w-7 h-7 text-gold" />
              </div>
              <div className="text-gold-gradient font-serif text-3xl lg:text-4xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-cream/50 font-body text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-serif text-2xl sm:text-3xl text-gold text-center mb-12"
          >
            Quy Trình Tạo Nên Tác Phẩm
          </motion.h3>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold via-gold/50 to-transparent hidden lg:block" />

            {/* Timeline Items */}
            <div className="space-y-12 lg:space-y-0">
              {missionData.timeline.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                    index !== 0 ? 'lg:mt-12' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${
                      index % 2 === 0
                        ? 'lg:text-right lg:pr-16'
                        : 'lg:col-start-2 lg:pl-16'
                    }`}
                  >
                    <div className="card-royal p-6 sm:p-8">
                      {/* Step Number */}
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-gradient text-navy-deep font-serif font-bold text-xl mb-4 ${
                          index % 2 === 0 ? 'lg:ml-auto' : ''
                        }`}
                      >
                        {item.step}
                      </div>
                      
                      <h4 className="font-serif text-xl sm:text-2xl text-gold mb-3">
                        {item.title}
                      </h4>
                      
                      <p className="font-body text-cream/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 0 0 rgba(212, 175, 55, 0.4)',
                          '0 0 0 10px rgba(212, 175, 55, 0)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-6 h-6 rounded-full bg-gold border-4 border-navy-deep"
                    />
                  </div>

                  {/* Image */}
                  <div
                    className={`mt-6 lg:mt-0 ${
                      index % 2 === 0
                        ? 'lg:col-start-2 lg:pl-16'
                        : 'lg:col-start-1 lg:row-start-1 lg:pr-16'
                    }`}
                  >
                    <div className="relative aspect-video rounded-lg overflow-hidden border border-gold/20 group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
                      {/* Step Badge */}
                      <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                        <span className="text-navy-deep font-serif font-bold">
                          {item.step}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
