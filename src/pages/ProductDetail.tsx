import { motion } from 'framer-motion';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Share2, 
  Heart, 
  Check, 
  Ruler, 
  Clock, 
  Shield,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { allArtworks } from '@/data/storeData';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const artwork = allArtworks.find(a => a.slug === slug);

  if (!artwork) {
    return (
      <div className="min-h-screen bg-navy-deep pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-gold mb-4">Không tìm thấy tác phẩm</h1>
          <Link to="/bo-suu-tap" className="btn-royal">
            Quay lại bộ sưu tập
          </Link>
        </div>
      </div>
    );
  }

  // Get related artworks
  const relatedArtworks = allArtworks.filter(a => 
    artwork.relatedIds?.includes(a.id) && a.id !== artwork.id
  );

  const galleryImages = artwork.gallery || [artwork.image];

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

      {/* Product Detail */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold/20">
                <img
                  src={galleryImages[selectedImage]}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {artwork.limited && (
                    <div className="bg-gold-gradient text-navy-deep px-4 py-2 rounded-full font-serif font-semibold">
                      Limited Edition {artwork.edition}
                    </div>
                  )}
                  {!artwork.inStock && (
                    <div className="bg-red-500 text-white px-4 py-2 rounded-full font-serif font-semibold">
                      Hết hàng
                    </div>
                  )}
                </div>

                {/* Navigation Arrows */}
                {galleryImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(prev => prev === 0 ? galleryImages.length - 1 : prev - 1)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-deep/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/20 transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(prev => (prev + 1) % galleryImages.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-deep/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/20 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {galleryImages.length > 1 && (
                <div className="flex gap-3">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === idx ? 'border-gold' : 'border-gold/20 hover:border-gold/50'
                      }`}
                    >
                      <img src={img} alt={`${artwork.title} - ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Title & Artist */}
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold-gradient mb-4">
                  {artwork.title}
                </h1>
                <p className="text-cream/70 font-body text-lg">
                  {artwork.artist}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-gold-gradient font-serif text-4xl font-bold">
                  {artwork.price}
                </span>
                {artwork.originalPrice && (
                  <span className="text-cream/40 font-body text-xl line-through">
                    {artwork.originalPrice}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-cream/80 font-body text-lg leading-relaxed">
                {artwork.description}
              </p>

              {/* Details */}
              <div className="card-royal rounded-xl p-6 space-y-4">
                <h3 className="font-serif text-xl text-gold mb-4">Thông tin chi tiết</h3>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Ruler className="w-5 h-5 text-gold" />
                    <div>
                      <span className="text-cream/50 font-body text-sm block">Kích thước</span>
                      <span className="text-cream font-body">{artwork.size}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-gold" />
                    <div>
                      <span className="text-cream/50 font-body text-sm block">Chất liệu</span>
                      <span className="text-cream font-body">{artwork.riceType}</span>
                    </div>
                  </div>
                  
                  {artwork.details && (
                    <>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-gold" />
                        <div>
                          <span className="text-cream/50 font-body text-sm block">Thờii gian hoàn thiện</span>
                          <span className="text-cream font-body">{artwork.details.completionTime}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-gold" />
                        <div>
                          <span className="text-cream/50 font-body text-sm block">Bảo hành</span>
                          <span className="text-cream font-body">{artwork.details.warranty}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-3">
                {[
                  'Handmade 100%',
                  'Vật liệu tự nhiên',
                  'Bảo hành chính hãng',
                  'Giao hàng toàn quốc',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full">
                    <Check className="w-4 h-4 text-gold" />
                    <span className="text-cream/80 font-body text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pt-4">
                {artwork.inStock ? (
                  <Link
                    to={`/dat-hang?artwork=${artwork.slug}`}
                    className="btn-royal flex items-center gap-3 px-8 py-4"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Đặt mua ngay
                  </Link>
                ) : (
                  <Link
                    to="/lien-he"
                    className="btn-royal-outline flex items-center gap-3 px-8 py-4"
                  >
                    Liên hệ đặt trước
                  </Link>
                )}
                
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
                    isLiked 
                      ? 'bg-red-500/20 border-red-500 text-red-500' 
                      : 'border-gold/30 text-gold hover:bg-gold/10'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Đã sao chép link!');
                  }}
                  className="w-14 h-14 rounded-full border border-gold/30 text-gold hover:bg-gold/10 flex items-center justify-center transition-all"
                >
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedArtworks.length > 0 && (
            <div className="mt-20">
              <h2 className="font-serif text-3xl text-gold-gradient mb-8 text-center">
                Tác phẩm liên quan
              </h2>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArtworks.map((related) => (
                  <Link
                    key={related.id}
                    to={`/bo-suu-tap/${related.slug}`}
                    className="card-royal rounded-xl overflow-hidden group"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl text-gold mb-2">{related.title}</h3>
                      <p className="text-gold-gradient font-serif text-2xl font-bold">{related.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
