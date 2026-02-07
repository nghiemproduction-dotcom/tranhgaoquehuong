import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Heart, 
  Users, 
  Award, 
  Target,
  Quote
} from 'lucide-react';
import { brandInfo, missionData, testimonials } from '@/data/storeData';

const values = [
  {
    icon: Heart,
    title: 'Tâm huyết',
    description: 'Mỗi tác phẩm được tạo nên với tất cả tình yêu và sự tận tâm',
  },
  {
    icon: Award,
    title: 'Chất lượng',
    description: 'Sử dụng nguyên liệu tự nhiên, quy trình chế biến tỉ mỉ',
  },
  {
    icon: Users,
    title: 'Cộng đồng',
    description: 'Góp phần lan tỏa văn hóa Việt và giúp đỡ ngườii nghèo',
  },
  {
    icon: Target,
    title: 'Sáng tạo',
    description: 'Không ngừng đổi mới, kết hợp truyền thống và hiện đại',
  },
];

const milestones = [
  { year: '2015', title: 'Thành lập', desc: 'Bắt đầu từ xưởng nhỏ với 3 nghệ nhân' },
  { year: '2017', title: 'Mở rộng', desc: 'Khai trương showroom đầu tiên tại TP.HCM' },
  { year: '2019', title: 'Quỹ thiện nguyện', desc: 'Thành lập quỹ giúp đỡ trẻ em vùng cao' },
  { year: '2021', title: 'Workshop', desc: 'Ra mắt chương trình trải nghiệm tranh gạo' },
  { year: '2024', title: '5000+ tác phẩm', desc: 'Cột mốc 5000 tác phẩm được bán ra' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Hero */}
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
              Về Chúng Tôi
            </h1>
            <p className="font-body text-xl text-cream/70 leading-relaxed">
              {brandInfo.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {missionData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-royal rounded-xl p-6 text-center"
              >
                <div className="text-gold-gradient font-serif text-3xl sm:text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-cream/60 font-body text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl text-gold-gradient mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <div className="space-y-4 text-cream/80 font-body leading-relaxed">
                <p>
                  TRANH GẠO QUÊ HƯƠNG được thành lập vào năm 2015 với mong muốn bảo tồn và phát huy 
                  nghệ thuật tranh gạo truyền thống của Việt Nam. Từ một xưởng nhỏ với chỉ 3 nghệ nhân, 
                  chúng tôi đã phát triển thành một thương hiệu được nhiều ngườii biết đến.
                </p>
                <p>
                  Mỗi bức tranh gạo không chỉ là một tác phẩm nghệ thuật, mà còn là kết tinh của 
                  tâm huyết, sự kiên nhẫn và tình yêu dành cho văn hóa dân tộc. Chúng tôi tự hào 
                  khi được góp phần lan tỏa giá trị này đến với cộng đồng.
                </p>
                <p>
                  Đặc biệt, một phần doanh thu từ mỗi bức tranh bán ra được dành cho quỹ thiện nguyện 
                  giúp đỡ trẻ em vùng cao và ngườii nghèo khó khăn.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20">
                <img
                  src="/images/timeline-4.jpg"
                  alt="Nghệ nhân làm tranh gạo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-2xl border border-gold/30" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold/10 rounded-2xl border border-gold/30" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-cream/60 font-body max-w-2xl mx-auto">
              Những nguyên tắc định hướng mọi hoạt động của chúng tôi
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-royal rounded-xl p-6 text-center group hover:border-gold/50 transition-all"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-all">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-xl text-gold mb-2">{value.title}</h3>
                <p className="text-cream/60 font-body text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Hành trình phát triển
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold via-gold/50 to-transparent hidden lg:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${index !== 0 ? 'lg:mt-12' : ''}`}
                >
                  <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:col-start-2 lg:pl-16'}`}>
                    <div className="card-royal rounded-xl p-6">
                      <span className="text-gold-gradient font-serif text-3xl font-bold">{milestone.year}</span>
                      <h3 className="font-serif text-xl text-gold mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-cream/60 font-body">{milestone.desc}</p>
                    </div>
                  </div>
                  
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 rounded-full bg-gold border-4 border-navy-deep" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Đội ngũ nghệ nhân
            </h2>
            <p className="text-cream/60 font-body max-w-2xl mx-auto">
              Những ngườii thợ tài hoa với nhiều năm kinh nghiệm trong nghệ thuật tranh gạo
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Nguyễn Văn A', role: 'Nghệ nhân trưởng', exp: '20 năm' },
              { name: 'Trần Thị B', role: 'Nghệ nhân cao cấp', exp: '15 năm' },
              { name: 'Lê Văn C', role: 'Nghệ nhân', exp: '12 năm' },
              { name: 'Phạm Thị D', role: 'Nghệ nhân', exp: '10 năm' },
            ].map((artist, index) => (
              <motion.div
                key={artist.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-royal rounded-xl p-6 text-center"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 border-2 border-gold/30 flex items-center justify-center">
                  <span className="text-gold font-serif text-2xl font-bold">
                    {artist.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-gold mb-1">{artist.name}</h3>
                <p className="text-cream/60 font-body text-sm mb-2">{artist.role}</p>
                <p className="text-gold-muted font-body text-xs">{artist.exp} kinh nghiệm</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-gold-gradient mb-4">
              Khách hàng nói gì
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-royal rounded-xl p-6"
              >
                <Quote className="w-8 h-8 text-gold/30 mb-4" />
                <p className="text-cream/80 font-body text-sm mb-4 line-clamp-4">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                    <span className="text-navy-deep font-serif font-bold">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-gold font-body text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-cream/50 font-body text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
