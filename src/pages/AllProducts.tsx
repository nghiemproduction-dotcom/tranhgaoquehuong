import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ShoppingBag, Eye, Sparkles, ChevronDown } from 'lucide-react';
import { allArtworks, artworkCategories } from '@/data/storeData';

export default function AllProducts() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter artworks
  const filteredArtworks = allArtworks.filter(artwork => {
    const matchesCategory = selectedCategory === 'all' || artwork.category === selectedCategory;
    const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-navy-deep pt-24 pb-20">
      {/* Header Section */}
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
              <Sparkles className="w-6 h-6 text-gold" />
              <div className="w-16 h-[1px] bg-gold-gradient" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
              Bộ Sưu Tập
            </h1>
            <p className="font-body text-lg text-cream/70">
              Khám phá những tác phẩm tranh gạo độc bản được tạo nên bởi các nghệ nhân tài hoa
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mb-12">
        <div className="max-w-6xl mx-auto">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo tên tranh hoặc nghệ nhân..."
              className="w-full pl-12 pr-4 py-4 bg-navy-light border border-gold/20 rounded-xl text-cream placeholder-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300 font-body"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-navy-light border border-gold/30 rounded-lg text-gold hover:bg-gold/10 transition-all duration-300"
            >
              <Filter className="w-4 h-4" />
              <span className="font-body text-sm">Lọc</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {artworkCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-lg font-body text-sm transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-gold text-navy-deep font-semibold'
                    : 'bg-navy-light border border-gold/30 text-cream/70 hover:text-gold hover:border-gold/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {filteredArtworks.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                <Search className="w-10 h-10 text-gold/50" />
              </div>
              <h3 className="font-serif text-2xl text-gold mb-2">Không tìm thấy tác phẩm</h3>
              <p className="text-cream/50 font-body">Vui lòng thử tìm kiếm với từ khóa khác</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="card-royal rounded-xl overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {artwork.limited && (
                          <div className="bg-navy-deep/90 backdrop-blur-sm border border-gold/50 px-3 py-1 rounded-full">
                            <span className="text-gold font-serif text-xs font-semibold">
                              Limited {artwork.edition}
                            </span>
                          </div>
                        )}
                        {!artwork.inStock && (
                          <div className="bg-red-500/90 backdrop-blur-sm px-3 py-1 rounded-full">
                            <span className="text-white font-serif text-xs font-semibold">
                              Hết hàng
                            </span>
                          </div>
                        )}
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
                          {artwork.inStock && (
                            <Link
                              to={`/dat-hang?artwork=${artwork.slug}`}
                              className="w-12 h-12 rounded-full bg-gold hover:bg-gold-light flex items-center justify-center text-navy-deep transition-all duration-300 hover:scale-110"
                            >
                              <ShoppingBag className="w-5 h-5" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-serif text-xl text-gold mb-2 group-hover:text-gold-light transition-colors">
                        {artwork.title}
                      </h3>
                      
                      <p className="text-cream/60 font-body text-sm mb-4">
                        {artwork.artist}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm mb-4">
                        <span className="text-cream/50 font-body">{artwork.size}</span>
                        <span className="text-gold-muted font-body">{artwork.riceType}</span>
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-gold/10 flex items-center justify-between">
                        <div>
                          <span className="text-gold-gradient font-serif text-2xl font-bold">
                            {artwork.price}
                          </span>
                          {artwork.originalPrice && (
                            <span className="text-cream/40 font-body text-sm line-through ml-2">
                              {artwork.originalPrice}
                            </span>
                          )}
                        </div>
                        {artwork.inStock ? (
                          <Link
                            to={`/dat-hang?artwork=${artwork.slug}`}
                            className="text-gold hover:text-gold-light font-body text-sm flex items-center gap-2 transition-colors"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            Đặt mua
                          </Link>
                        ) : (
                          <span className="text-cream/40 font-body text-sm">Liên hệ</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
