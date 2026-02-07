import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Ruler, 
  Palette, 
  Wheat, 
  Send, 
  Check,
  Sparkles,
  Phone,
  Mail,
  User,
  Loader2,
  X
} from 'lucide-react';
import { orderFormData, socialLinks } from '@/data/storeData';

export default function OrderSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    size: '',
    theme: '',
    riceType: '',
    note: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      showToast('Vui lòng nhập họ và tên', 'error');
      return;
    }
    if (!formData.phone.trim()) {
      showToast('Vui lòng nhập số điện thoại', 'error');
      return;
    }
    if (!formData.size) {
      showToast('Vui lòng chọn kích thước', 'error');
      return;
    }
    if (!formData.theme) {
      showToast('Vui lòng chọn chủ đề', 'error');
      return;
    }
    if (!formData.riceType) {
      showToast('Vui lòng chọn loại gạo', 'error');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    showToast('Đặt hàng thành công! Chúng tôi sẽ liên hệ sớm.', 'success');
    
    // Reset after 3 seconds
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
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="order" className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className={`fixed top-4 left-1/2 z-50 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 ${
              toast.type === 'success' 
                ? 'bg-green-500/90 border border-green-400' 
                : 'bg-red-500/90 border border-red-400'
            }`}
          >
            {toast.type === 'success' ? (
              <Check className="w-5 h-5 text-white" />
            ) : (
              <X className="w-5 h-5 text-white" />
            )}
            <span className="text-white font-body">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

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
        className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 -right-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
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
            {orderFormData.title}
          </h2>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            {orderFormData.subtitle}
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="card-royal rounded-2xl p-8 sm:p-12">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
                >
                  <Check className="w-12 h-12 text-green-400" />
                </motion.div>
                <h3 className="font-serif text-3xl text-gold mb-4">
                  Đặt hàng thành công!
                </h3>
                <p className="text-cream/70 font-body text-lg">
                  Cảm ơn bạn đã tin tưởng. Chúng tôi sẽ liên hệ trong vòng 24 giờ.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Info */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-gold font-body text-sm">
                      <User className="w-4 h-4" />
                      Họ và tên <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body"
                      placeholder="Nhập họ và tên"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-gold font-body text-sm">
                      <Phone className="w-4 h-4" />
                      Số điện thoại <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-gold font-body text-sm">
                    <Mail className="w-4 h-4" />
                    Email (không bắt buộc)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body"
                    placeholder="Nhập email của bạn"
                  />
                </div>

                {/* Selection Grid */}
                <div className="grid sm:grid-cols-3 gap-6">
                  {/* Size Selection */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-gold font-body text-sm">
                      <Ruler className="w-4 h-4" />
                      Kích thước <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-navy-deep">Chọn kích thước</option>
                      {orderFormData.sizes.map(size => (
                        <option key={size.value} value={size.value} className="bg-navy-deep">
                          {size.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Theme Selection */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-gold font-body text-sm">
                      <Palette className="w-4 h-4" />
                      Chủ đề <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="theme"
                      value={formData.theme}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-navy-deep">Chọn chủ đề</option>
                      {orderFormData.themes.map(theme => (
                        <option key={theme.value} value={theme.value} className="bg-navy-deep">
                          {theme.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Rice Type Selection */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-gold font-body text-sm">
                      <Wheat className="w-4 h-4" />
                      Loại gạo <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="riceType"
                      value={formData.riceType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-navy-deep">Chọn loại gạo</option>
                      {orderFormData.riceTypes.map(type => (
                        <option key={type.value} value={type.value} className="bg-navy-deep">
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Note */}
                <div className="space-y-2">
                  <label className="text-gold font-body text-sm">
                    Ghi chú thêm (không bắt buộc)
                  </label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-navy-deep/50 border border-gold/30 rounded-lg text-cream placeholder-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body resize-none"
                    placeholder="Mô tả chi tiết yêu cầu của bạn..."
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-royal py-4 text-lg flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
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
                </div>

                {/* Note */}
                <p className="text-center text-cream/50 font-body text-sm">
                  {orderFormData.note}
                </p>
              </form>
            )}
          </div>
        </motion.div>

        {/* Quick Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto mt-12 text-center"
        >
          <p className="text-cream/60 font-body mb-4">
            Hoặc liên hệ trực tiếp qua
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href={socialLinks.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-zalo/20 hover:bg-zalo/30 border border-zalo/50 text-white transition-all duration-300 hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.49 10.272l-.536.267c-.933.467-1.871.933-2.805 1.4-1.036.517-2.072 1.036-3.108 1.553-.089.044-.179.089-.268.134-.179.089-.313.045-.402-.134-.045-.089-.089-.179-.134-.268-.268-.536-.536-1.071-.804-1.607-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134 1.251-.625 2.501-1.251 3.752-1.876.536-.268 1.071-.536 1.607-.804.179-.089.313-.045.402.134.179.358.358.715.536 1.071.045.089.089.179.134.268.045.089.045.179-.044.268zm-2.323 3.214c.313-.156.625-.313.938-.469.313-.156.625-.313.938-.469.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-1.116.558-2.232 1.116-3.348 1.674-.089.045-.179.089-.268.134-.179.089-.313.045-.402-.134-.134-.268-.268-.536-.402-.804-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134.313-.156.625-.313.938-.469.179-.089.358-.179.536-.268.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-.313.156-.625.313-.938.469zm4.911-6.428c-.313.156-.625.313-.938.469-.313.156-.625.313-.938.469-.179.089-.313.045-.402-.134-.134-.268-.268-.536-.402-.804-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134 1.116-.558 2.232-1.116 3.348-1.674.089-.045.179-.089.268-.134.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-.313.156-.625.313-.938.469z"/>
              </svg>
              <span className="font-body">Chat Zalo</span>
            </a>
            <a
              href={socialLinks.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-messenger/20 hover:bg-messenger/30 border border-messenger/50 text-white transition-all duration-300 hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 2.54.94 4.86 2.5 6.64L2 22l3.64-2.5A9.91 9.91 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1.14 13.5l-2.58-2.76-5.04 2.76 5.54-5.86 2.64 2.76 4.98-2.76-5.54 5.86z"/>
              </svg>
              <span className="font-body">Messenger</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
