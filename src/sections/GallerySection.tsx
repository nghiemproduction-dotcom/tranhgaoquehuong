import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Eye, ShoppingBag, X } from 'lucide-react';
import { limitedArtworks } from '@/data/storeData';

export default function GallerySection() {
  const ref = useRef(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedArtwork, setSelectedArtwork] = useState<typeof limitedArtworks[0] | null>(null);

  const checkScrollability = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 400;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollability, 300);
    }
  };

  const closeLightbox = () => {
    setSelectedArtwork(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 rice-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
      />

      <div className="relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-16 px-4 sm:px-6 lg:px-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-gold-gradient" />
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="w-12 h-[1px] bg-gold-gradient" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Kiệt Tác Độc Bản
          </h2>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            Những tác phẩm giớii hạn được tạo nên bởi các nghệ nhân tài hoa,
            mỗi bức tranh là một bản gốc duy nhất không thể tái tạo.
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? 'bg-gold/20 hover:bg-gold/40 text-gold border border-gold/50'
                  : 'bg-navy-light/50 text-cream/30 border border-cream/10 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          
          <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? 'bg-gold/20 hover:bg-gold/40 text-gold border border-gold/50'
                  : 'bg-navy-light/50 text-cream/30 border border-cream/10 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Slider */}
          <div
            ref={sliderRef}
            onScroll={checkScrollability}
            className="flex gap-6 overflow-x-auto scrollbar-hide px-16 sm:px-24 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {limitedArtworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-shrink-0 w-[320px] sm:w-[380px]"
              >
                <div className="card-royal rounded-xl overflow-hidden group h-full">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Limited Edition Badge */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-navy-deep/90 backdrop-blur-sm border border-gold/50 px-3 py-1.5 rounded-full">
                        <span className="text-gold font-serif text-xs font-semibold">
                          Limited {artwork.edition}
                        </span>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <div className="flex gap-4">
                        <Link 
                          to={`/bo-suu-tap/${artwork.slug}`}
                          className="w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/50 flex items-center justify-center text-gold transition-all duration-300 hover:scale-110"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <Link 
                          to={`/dat-hang?artwork=${artwork.slug}`}
                          className="w-12 h-12 rounded-full bg-gold hover:bg-gold-light flex items-center justify-center text-navy-deep transition-all duration-300 hover:scale-110"
                        >
                          <ShoppingBag className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-gold mb-2 group-hover:text-gold-light transition-colors">
                      {artwork.title}
                    </h3>
                    
                    <p className="text-cream/60 font-body text-sm mb-4">
                      {artwork.artist}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-cream/50 font-body">
                        {artwork.size}
                      </span>
                      <span className="text-gold-muted font-body">
                        {artwork.riceType}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gold/10">
                      <span className="text-gold-gradient font-serif text-2xl font-bold">
                        {artwork.price}
                      </span>
                      <Link 
                        to={`/dat-hang?artwork=${artwork.slug}`}
                        className="text-gold hover:text-gold-light font-body text-sm flex items-center gap-2 transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Đặt mua
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 px-4"
        >
          <Link to="/bo-suu-tap" className="btn-royal-outline inline-block">
            Xem Tất Cả Tác Phẩm
          </Link>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-navy-deep/95 backdrop-blur-lg" />
            
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/50 flex items-center justify-center text-gold transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Image */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-gold/30">
                  <img
                    src={selectedArtwork.image}
                    alt={selectedArtwork.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Info */}
                <div className="text-left">
                  <div className="inline-block px-3 py-1 bg-gold/20 border border-gold/50 rounded-full mb-4">
                    <span className="text-gold font-serif text-sm">
                      Limited Edition {selectedArtwork.edition}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-3xl sm:text-4xl text-gold-gradient mb-4">
                    {selectedArtwork.title}
                  </h3>
                  
                  <p className="text-cream/70 font-body text-lg mb-6">
                    {selectedArtwork.artist}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex justify-between py-2 border-b border-gold/10">
                      <span className="text-cream/50 font-body">Kích thước</span>
                      <span className="text-cream font-body">{selectedArtwork.size}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gold/10">
                      <span className="text-cream/50 font-body">Chất liệu</span>
                      <span className="text-cream font-body">{selectedArtwork.riceType}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gold-gradient font-serif text-3xl font-bold">
                      {selectedArtwork.price}
                    </span>
                    <Link 
                      to={`/dat-hang?artwork=${selectedArtwork.slug}`}
                      className="btn-royal flex items-center gap-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Đặt mua
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
