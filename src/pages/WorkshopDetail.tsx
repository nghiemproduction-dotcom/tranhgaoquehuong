import { motion } from 'framer-motion';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Check, 
  Calendar,
  Star,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Send
} from 'lucide-react';
import { experiencePackages } from '@/data/storeData';

export default function WorkshopDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [participants, setParticipants] = useState(1);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const workshop = experiencePackages.find(p => p.slug === slug);

  if (!workshop) {
    return (
      <div className="min-h-screen bg-navy-deep pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-gold mb-4">Không tìm thấy workshop</h1>
          <Link to="/workshop" className="btn-royal">
            Quay lại danh sách
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = workshop.gallery || [workshop.image];
  const [currentImage, setCurrentImage] = useState(0);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert('Đã gửi yêu cầu đặt lịch! Chúng tôi sẽ liên hệ sớm.');
    setShowBookingForm(false);
  };

  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Breadcrumb */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-cream/60 hover:text-gold transition-colors font-body"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-gold/20">
                <img
                  src={galleryImages[currentImage]}
                  alt={workshop.title}
                  className="w-full h-full object-cover"
                />
                
                {galleryImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImage(prev => prev === 0 ? galleryImages.length - 1 : prev - 1)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-deep/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/20 transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentImage(prev => (prev + 1) % galleryImages.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-deep/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/20 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {workshop.popular && (
                  <div className="absolute top-4 left-4 bg-gold-gradient text-navy-deep px-4 py-2 rounded-full font-serif font-semibold flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Phổ biến nhất
                  </div>
                )}
              </div>

              {galleryImages.length > 1 && (
                <div className="flex gap-3">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImage(idx)}
                      className={`w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImage === idx ? 'border-gold' : 'border-gold/20 hover:border-gold/50'
                      }`}
                    >
                      <img src={img} alt={`${workshop.title} - ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold-gradient mb-4">
                  {workshop.title}
                </h1>
                <p className="text-cream/70 font-body text-lg">{workshop.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-gold-gradient font-serif text-4xl font-bold">
                  {workshop.price}
                </span>
                {workshop.originalPrice && (
                  <span className="text-cream/40 font-body text-xl line-through">
                    {workshop.originalPrice}
                  </span>
                )}
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card-royal rounded-xl p-4 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold" />
                  <div>
                    <span className="text-cream/50 font-body text-sm block">Thờii lượng</span>
                    <span className="text-cream font-body">{workshop.duration}</span>
                  </div>
                </div>
                <div className="card-royal rounded-xl p-4 flex items-center gap-3">
                  <Users className="w-5 h-5 text-gold" />
                  <div>
                    <span className="text-cream/50 font-body text-sm block">Số ngườii tối đa</span>
                    <span className="text-cream font-body">{workshop.maxParticipants} ngườii</span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="card-royal rounded-xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Bạn sẽ nhận được
                </h3>
                <ul className="space-y-2">
                  {workshop.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-cream/80 font-body">
                      <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Includes */}
              <div className="card-royal rounded-xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4">Bao gồm</h3>
                <ul className="space-y-2">
                  {workshop.includes?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-cream/80 font-body text-sm">
                      <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                onClick={() => setShowBookingForm(true)}
                className="w-full btn-royal py-4 text-lg flex items-center justify-center gap-3"
              >
                <Calendar className="w-5 h-5" />
                Đặt lịch ngay
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-royal rounded-2xl p-8"
          >
            <h2 className="font-serif text-2xl text-gold mb-6">Chi tiết workshop</h2>
            <div className="prose prose-invert max-w-none">
              {workshop.longDescription?.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-cream/80 font-body leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-deep/95 backdrop-blur-lg" onClick={() => setShowBookingForm(false)} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-full max-w-lg card-royal rounded-2xl p-8 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={() => setShowBookingForm(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold/20 transition-all"
            >
              ✕
            </button>

            <h2 className="font-serif text-2xl text-gold-gradient mb-2">Đặt lịch workshop</h2>
            <p className="text-cream/60 font-body mb-6">{workshop.title}</p>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="text-gold font-body text-sm mb-2 block">Họ và tên *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                  placeholder="Nhập họ và tên"
                />
              </div>

              <div>
                <label className="text-gold font-body text-sm mb-2 block">Số điện thoại *</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                  placeholder="Nhập số điện thoại"
                />
              </div>

              <div>
                <label className="text-gold font-body text-sm mb-2 block">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                  placeholder="Nhập email (không bắt buộc)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gold font-body text-sm mb-2 block">Ngày *</label>
                  <select
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                  >
                    <option value="">Chọn ngày</option>
                    {workshop.availableDates?.map((date, idx) => (
                      <option key={idx} value={date}>{date}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-gold font-body text-sm mb-2 block">Giờ *</label>
                  <select
                    required
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                  >
                    <option value="">Chọn giờ</option>
                    {workshop.timeSlots?.map((time, idx) => (
                      <option key={idx} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gold font-body text-sm mb-2 block">Số ngườii tham gia *</label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setParticipants(Math.max(1, participants - 1))}
                    className="w-10 h-10 rounded-lg bg-gold/10 text-gold hover:bg-gold/20 font-bold"
                  >
                    -
                  </button>
                  <span className="text-cream font-body text-lg w-8 text-center">{participants}</span>
                  <button
                    type="button"
                    onClick={() => setParticipants(Math.min(workshop.maxParticipants, participants + 1))}
                    className="w-10 h-10 rounded-lg bg-gold/10 text-gold hover:bg-gold/20 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="text-gold font-body text-sm mb-2 block">Ghi chú</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body resize-none"
                  placeholder="Yêu cầu đặc biệt..."
                />
              </div>

              <button type="submit" className="w-full btn-royal py-4 flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Gửi yêu cầu
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
