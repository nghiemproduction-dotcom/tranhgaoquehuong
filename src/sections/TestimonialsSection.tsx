import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Thị Minh',
    role: 'Doanh nhân',
    avatar: 'M',
    content: 'Tôi đã đặt một bức tranh gạo làm quà tặng cho đối tác. Chất lượng vượt xa mong đợi, từng hạt gạo được gắn tỉ mỉ, tác phẩm thật sự có hồn. Đối tác của tôi rất ấn tượng!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Trần Văn Hùng',
    role: 'Giám đốc Marketing',
    avatar: 'H',
    content: 'Workshop tranh gạo là hoạt động team building tuyệt vờii nhất mà công ty tôi từng tổ chức. Mọi ngườii đều hào hứng và có một tác phẩm để mang về làm kỷ niệm.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Lê Thị Hương',
    role: 'Nhà thiết kế',
    avatar: 'H',
    content: 'Mình rất thích ý nghĩa thiện nguyện của TRANH GẠO QUÊ HƯƠNG. Mỗi bức tranh không chỉ đẹp mà còn giúp đỡ được những mảnh đờii khó khăn. Sẽ ủng hộ dài dài!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Phạm Quốc Bảo',
    role: 'Chủ nhà hàng',
    avatar: 'B',
    content: 'Tranh gạo treo trong nhà hàng của tôi luôn nhận được lờii khen từ khách hàng. Phong cách truyền thống kết hợp với sự sang trọng, rất phù hợp với không gian.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 rice-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Decorative Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/3 -left-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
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
            <Quote className="w-5 h-5 text-gold" />
            <div className="w-12 h-[1px] bg-gold-gradient" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Khách Hàng Nói Gì
          </h2>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            Những chia sẻ chân thành từ khách hàng đã trải nghiệm dịch vụ của chúng tôi.
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prev}
              className="absolute -left-4 sm:-left-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/50 flex items-center justify-center text-gold transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={next}
              className="absolute -right-4 sm:-right-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/50 flex items-center justify-center text-gold transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Testimonial Card */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="card-royal rounded-2xl p-8 sm:p-12"
            >
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                  <Quote className="w-8 h-8 text-gold" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>

              {/* Content */}
              <p className="text-cream/90 font-body text-lg sm:text-xl text-center leading-relaxed mb-8">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center mb-3">
                  <span className="text-navy-deep font-serif text-xl font-bold">
                    {testimonials[currentIndex].avatar}
                  </span>
                </div>
                <h4 className="text-gold font-serif text-lg font-semibold">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-cream/50 font-body text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gold w-8'
                      : 'bg-gold/30 hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
