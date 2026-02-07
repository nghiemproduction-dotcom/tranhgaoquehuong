import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Facebook, 
  Instagram, 
  Youtube,
  Check,
  Loader2
} from 'lucide-react';
import { contactInfo, socialLinks } from '@/data/storeData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-16 overflow-hidden">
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
              <Mail className="w-6 h-6 text-gold" />
              <div className="w-16 h-[1px] bg-gold-gradient" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
              Liên Hệ
            </h1>
            <p className="font-body text-lg text-cream/70">
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn
            </p>
          </motion.div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Phone, title: 'Điện thoại', content: contactInfo.phone, href: `tel:${contactInfo.phone}` },
              { icon: Mail, title: 'Email', content: contactInfo.email, href: `mailto:${contactInfo.email}` },
              { icon: MapPin, title: 'Địa chỉ', content: contactInfo.address, href: contactInfo.googleMapsUrl },
              { icon: Clock, title: 'Giờ làm việc', content: contactInfo.workingHours, href: null },
            ].map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href || undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card-royal rounded-xl p-6 text-center group ${item.href ? 'hover:border-gold/50 cursor-pointer' : ''}`}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-all">
                  <item.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-serif text-lg text-gold mb-2">{item.title}</h3>
                <p className="text-cream/70 font-body text-sm">{item.content}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form & Map */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="card-royal rounded-2xl p-8">
                <h2 className="font-serif text-2xl text-gold-gradient mb-6">
                  Gửi tin nhắn cho chúng tôi
                </h2>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-10 h-10 text-green-400" />
                    </div>
                    <h3 className="font-serif text-2xl text-gold mb-2">Đã gửi thành công!</h3>
                    <p className="text-cream/70 font-body">Chúng tôi sẽ liên hệ với bạn sớm.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-gold font-body text-sm mb-2 block">Họ và tên *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body"
                          placeholder="Nhập họ và tên"
                        />
                      </div>
                      <div>
                        <label className="text-gold font-body text-sm mb-2 block">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body"
                          placeholder="Nhập email"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-gold font-body text-sm mb-2 block">Số điện thoại</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body"
                          placeholder="Nhập số điện thoại"
                        />
                      </div>
                      <div>
                        <label className="text-gold font-body text-sm mb-2 block">Chủ đề *</label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                        >
                          <option value="">Chọn chủ đề</option>
                          <option value="order">Đặt hàng</option>
                          <option value="workshop">Đăng ký workshop</option>
                          <option value="collab">Hợp tác</option>
                          <option value="other">Khác</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-gold font-body text-sm mb-2 block">Nội dung *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body resize-none"
                        placeholder="Nhập nội dung tin nhắn..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-royal py-4 flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Đang gửi...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Gửi tin nhắn
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Map */}
              <div className="card-royal rounded-2xl p-2">
                <div className="aspect-video rounded-xl overflow-hidden bg-navy-light flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4241674197956!2d106.69874297480558!3d10.77928368931875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f47df59b94f%3A0x6bbc738ab7a847f2!2sHo%20Chi%20Minh%20City!5e0!3m2!1sen!2svn!4v1704067200000!5m2!1sen!2svn"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale-[30%]"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="card-royal rounded-2xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4">Kết nối với chúng tôi</h3>
                <div className="flex gap-4">
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#1877F2]/20 hover:bg-[#1877F2]/30 border border-[#1877F2]/50 flex items-center justify-center text-white transition-all hover:scale-110"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-pink-500/50 flex items-center justify-center text-pink-400 transition-all hover:scale-110"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 flex items-center justify-center text-red-400 transition-all hover:scale-110"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="card-royal rounded-2xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4">Liên hệ nhanh</h3>
                <div className="space-y-3">
                  <a
                    href={socialLinks.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-zalo/10 hover:bg-zalo/20 border border-zalo/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-zalo flex items-center justify-center">
                      <span className="text-white font-bold text-sm">Zalo</span>
                    </div>
                    <div>
                      <p className="text-white font-body font-semibold">Chat Zalo</p>
                      <p className="text-cream/60 font-body text-sm">Phản hồi trong 5 phút</p>
                    </div>
                  </a>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-gold/10 hover:bg-gold/20 border border-gold/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                      <Phone className="w-5 h-5 text-navy-deep" />
                    </div>
                    <div>
                      <p className="text-gold font-body font-semibold">Gọi điện</p>
                      <p className="text-cream/60 font-body text-sm">{contactInfo.phone}</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
