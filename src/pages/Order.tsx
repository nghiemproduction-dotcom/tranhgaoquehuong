import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Send, 
  Check, 
  Loader2, 
  ShoppingBag, 
  Ruler, 
  Palette, 
  Wheat,
  User,
  Phone,
  Mail,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { orderFormData, allArtworks, socialLinks } from '@/data/storeData';

export default function Order() {
  const [searchParams] = useSearchParams();
  const artworkSlug = searchParams.get('artwork');
  const selectedArtwork = allArtworks.find(a => a.slug === artworkSlug);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    size: selectedArtwork ? 'custom' : '',
    theme: selectedArtwork ? selectedArtwork.category : '',
    riceType: '',
    note: selectedArtwork ? `Quan tâm đến tác phẩm: ${selectedArtwork.title}` : '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  // Calculate estimated price
  useEffect(() => {
    let price = 0;
    
    // Size price
    const sizeOption = orderFormData.sizes.find(s => s.value === formData.size);
    if (sizeOption) price += sizeOption.price;
    
    // Rice type price
    const riceOption = orderFormData.riceTypes.find(r => r.value === formData.riceType);
    if (riceOption) price += riceOption.price;
    
    setEstimatedPrice(price);
  }, [formData.size, formData.riceType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phone.trim() || !formData.size || !formData.theme || !formData.riceType) {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        size: '',
        theme: '',
        riceType: '',
        note: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 rice-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-light/50 to-navy-deep" />
        
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-cream/60 hover:text-gold transition-colors font-body mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại trang chủ
            </Link>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-gold-gradient" />
              <Sparkles className="w-5 h-5 text-gold" />
              <div className="w-12 h-[1px] bg-gold-gradient" />
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl text-gold-gradient mb-4">
              {selectedArtwork ? `Đặt mua: ${selectedArtwork.title}` : orderFormData.title}
            </h1>
            <p className="font-body text-lg text-cream/70">
              {selectedArtwork 
                ? 'Hoàn tất thông tin để chúng tôi liên hệ xác nhận đơn hàng' 
                : orderFormData.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Selected Artwork Card */}
      {selectedArtwork && (
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-royal rounded-xl p-4 flex gap-4 items-center"
            >
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-serif text-xl text-gold">{selectedArtwork.title}</h3>
                <p className="text-cream/60 font-body text-sm">{selectedArtwork.artist}</p>
                <p className="text-gold-gradient font-serif text-2xl font-bold mt-1">{selectedArtwork.price}</p>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="card-royal rounded-2xl p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-12 h-12 text-green-400" />
                    </div>
                    <h3 className="font-serif text-3xl text-gold mb-4">Đặt hàng thành công!</h3>
                    <p className="text-cream/70 font-body text-lg">
                      Cảm ơn bạn đã tin tưởng. Chúng tôi sẽ liên hệ trong vòng 24 giờ.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Info */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                          <User className="w-4 h-4" />
                          Họ và tên <span className="text-red-400">*</span>
                        </label>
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
                        <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                          <Phone className="w-4 h-4" />
                          Số điện thoại <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body"
                          placeholder="Nhập số điện thoại"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                        <Mail className="w-4 h-4" />
                        Email (không bắt buộc)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body"
                        placeholder="Nhập email của bạn"
                      />
                    </div>

                    {/* Selection Grid */}
                    <div className="grid sm:grid-cols-3 gap-5">
                      <div>
                        <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                          <Ruler className="w-4 h-4" />
                          Kích thước <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="size"
                          value={formData.size}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                        >
                          <option value="">Chọn kích thước</option>
                          {orderFormData.sizes.map(size => (
                            <option key={size.value} value={size.value}>{size.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                          <Palette className="w-4 h-4" />
                          Chủ đề <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="theme"
                          value={formData.theme}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                        >
                          <option value="">Chọn chủ đề</option>
                          {orderFormData.themes.map(theme => (
                            <option key={theme.value} value={theme.value}>{theme.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-gold font-body text-sm mb-2">
                          <Wheat className="w-4 h-4" />
                          Loại gạo <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="riceType"
                          value={formData.riceType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none font-body"
                        >
                          <option value="">Chọn loại gạo</option>
                          {orderFormData.riceTypes.map(type => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Note */}
                    <div>
                      <label className="text-gold font-body text-sm mb-2 block">
                        Ghi chú thêm (không bắt buộc)
                      </label>
                      <textarea
                        name="note"
                        value={formData.note}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none font-body resize-none"
                        placeholder="Mô tả chi tiết yêu cầu của bạn..."
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-royal py-4 text-lg flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Đang xử lý...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          {orderFormData.ctaButton}
                        </>
                      )}
                    </button>

                    <p className="text-center text-cream/50 font-body text-sm">
                      {orderFormData.note}
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Price Estimate */}
              <div className="card-royal rounded-xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  Ước tính giá
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-cream/60 font-body">Kích thước:</span>
                    <span className="text-cream font-body">
                      {orderFormData.sizes.find(s => s.value === formData.size)?.label.split(' - ')[0] || '-'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-cream/60 font-body">Loại gạo:</span>
                    <span className="text-cream font-body">
                      {orderFormData.riceTypes.find(r => r.value === formData.riceType)?.label.split(' (')[0] || '-'}
                    </span>
                  </div>
                  <div className="border-t border-gold/20 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gold font-body">Tạm tính:</span>
                      <span className="text-gold-gradient font-serif text-2xl font-bold">
                        {estimatedPrice > 0 ? estimatedPrice.toLocaleString('vi-VN') + 'đ' : '-'}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-cream/50 font-body text-xs mt-4">
                  * Giá chính xác sẽ được xác nhận sau khi liên hệ
                </p>
              </div>

              {/* Contact Quick */}
              <div className="card-royal rounded-xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4">Liên hệ nhanh</h3>
                <div className="space-y-3">
                  <a
                    href={socialLinks.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-zalo/10 hover:bg-zalo/20 border border-zalo/30 transition-all"
                  >
                    <span className="text-white font-body font-semibold">Zalo</span>
                    <span className="text-cream/60 font-body text-sm ml-auto">Chat ngay</span>
                  </a>
                  <a
                    href={socialLinks.messenger}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-messenger/10 hover:bg-messenger/20 border border-messenger/30 transition-all"
                  >
                    <span className="text-white font-body font-semibold">Messenger</span>
                    <span className="text-cream/60 font-body text-sm ml-auto">Chat ngay</span>
                  </a>
                </div>
              </div>

              {/* Why Choose */}
              <div className="card-royal rounded-xl p-6">
                <h3 className="font-serif text-xl text-gold mb-4">Cam kết</h3>
                <ul className="space-y-2">
                  {[
                    'Tư vấn miễn phí 24/7',
                    'Bảo hành chính hãng',
                    'Giao hàng toàn quốc',
                    'Đổi trả trong 7 ngày',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-cream/80 font-body text-sm">
                      <Check className="w-4 h-4 text-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
