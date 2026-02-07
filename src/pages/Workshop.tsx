import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Users, Check, Star, Sparkles, ArrowRight, Calendar } from 'lucide-react';
import { experiencePackages } from '@/data/storeData';

export default function Workshop() {
  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Hero Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 rice-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-light/50 to-navy-deep" />
        
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-[1px] bg-gold-gradient" />
              <Sparkles className="w-6 h-6 text-gold" />
              <div className="w-16 h-[1px] bg-gold-gradient" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
              Workshop & Trải Nghiệm
            </h1>
            <p className="font-body text-lg text-cream/70 mb-8">
              Tham gia workshop độc đáo để tự tay tạo nên tác phẩm tranh gạo của riêng bạn.
              Phù hợp cho cá nhân, nhóm bạn và team building doanh nghiệp.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full">
                <Calendar className="w-4 h-4 text-gold" />
                <span className="text-cream/80 font-body text-sm">Đặt lịch linh hoạt</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full">
                <Users className="w-4 h-4 text-gold" />
                <span className="text-cream/80 font-body text-sm">Nhóm từ 1-100 ngườii</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full">
                <Check className="w-4 h-4 text-gold" />
                <span className="text-cream/80 font-body text-sm">Mang tác phẩm về nhà</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Workshop Packages */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {experiencePackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className={`relative ${pkg.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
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

                <div className={`card-royal rounded-2xl overflow-hidden h-full flex flex-col ${
                  pkg.popular ? 'border-gold/50 shadow-gold-lg' : ''
                }`}>
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
                    
                    {/* Price Tag */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-navy-deep/90 backdrop-blur-sm border border-gold/30 px-4 py-2 rounded-lg">
                        <span className="text-gold-gradient font-serif text-xl font-bold">
                          {pkg.price}
                        </span>
                        {pkg.originalPrice && (
                          <span className="text-cream/40 font-body text-sm line-through ml-2">
                            {pkg.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-1 text-cream/60">
                        <Clock className="w-4 h-4" />
                        <span className="font-body">{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-cream/60">
                        <Users className="w-4 h-4" />
                        <span className="font-body">Tối đa {pkg.maxParticipants} ngườii</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl text-gold mb-2">{pkg.title}</h3>
                    <p className="text-cream/60 font-body mb-6">{pkg.description}</p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6 flex-1">
                      {pkg.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-cream/80 font-body text-sm">
                          <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      to={`/workshop/${pkg.slug}`}
                      className={`w-full py-3 rounded-lg font-serif font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                        pkg.popular ? 'btn-royal' : 'btn-royal-outline'
                      }`}
                    >
                      Xem chi tiết
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mt-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Tại sao chọn workshop của chúng tôi?
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: 'Nghệ nhân chuyên nghiệp', desc: 'Đội ngũ nghệ nhân có nhiều năm kinh nghiệm' },
              { icon: Check, title: 'Vật liệu chất lượng', desc: 'Gạo nếp nguyên chất, keo thực vật an toàn' },
              { icon: Calendar, title: 'Lịch linh hoạt', desc: 'Đặt lịch theo thờii gian của bạn' },
              { icon: Star, title: 'Trải nghiệm độc đáo', desc: 'Hoạt động sáng tạo và ý nghĩa' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-royal rounded-xl p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-lg text-gold mb-2">{item.title}</h3>
                <p className="text-cream/60 font-body text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mt-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-royal rounded-2xl p-8 sm:p-12 text-center"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Bạn cần tư vấn?
            </h2>
            <p className="text-cream/70 font-body mb-8 max-w-xl mx-auto">
              Liên hệ với chúng tôi để được tư vấn về workshop phù hợp nhất cho nhu cầu của bạn.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/lien-he" className="btn-royal">
                Liên hệ ngay
              </Link>
              <a 
                href="tel:0901234567" 
                className="btn-royal-outline"
              >
                Gọi điện
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
