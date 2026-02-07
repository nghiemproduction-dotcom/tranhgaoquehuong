import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  ThumbsUp, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  Verified,
  Globe
} from 'lucide-react';
import { socialFeedData } from '@/data/storeData';

export default function SocialFeedSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  const handleLike = (postId: number) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <section id="social" className="relative py-24 sm:py-32 bg-navy-deep overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 rice-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Decorative Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-1/3 -right-64 w-[500px] h-[500px] rounded-full bg-gold blur-[150px]"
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
            <Globe className="w-5 h-5 text-gold" />
            <div className="w-12 h-[1px] bg-gold-gradient" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Nhịp Sống Tranh Gạo
          </h2>
          
          <p className="font-body text-lg text-cream/70 leading-relaxed">
            Cập nhật những hoạt động mới nhất, câu chuyện đằng sau mỗi tác phẩm
            và hành trình lan tỏa yêu thương của chúng tôi.
          </p>
        </motion.div>

        {/* Social Feed Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {socialFeedData.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="card-royal rounded-xl overflow-hidden"
              >
                {/* Post Header */}
                <div className="p-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 border border-gold/30 flex items-center justify-center">
                      <span className="text-gold font-serif text-lg font-bold">T</span>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-gold font-serif font-semibold text-sm">
                          {post.author.name}
                        </span>
                        <Verified className="w-4 h-4 text-gold fill-gold" />
                      </div>
                      <div className="flex items-center gap-2 text-cream/40 text-xs">
                        <span>{post.time}</span>
                        <span>·</span>
                        <Globe className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                  
                  <button className="text-cream/40 hover:text-gold transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Content */}
                <div className="px-4 pb-3">
                  <p className="text-cream/80 font-body text-sm leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>
                </div>

                {/* Post Image */}
                <div className="relative aspect-video bg-navy-light border-y border-gold/10 overflow-hidden">
                  <img
                    src={post.image}
                    alt="Post image"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Post Stats */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-gold/10">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                      <ThumbsUp className="w-3 h-3 text-white fill-white" />
                    </div>
                    <span className="text-cream/50 text-sm">
                      {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-cream/50 text-sm">
                    <span>{post.comments} bình luận</span>
                    <span>{post.shares} lượt chia sẻ</span>
                  </div>
                </div>

                {/* Post Actions */}
                <div className="px-2 py-2 flex items-center justify-around">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      likedPosts.includes(post.id)
                        ? 'text-blue-400 bg-blue-400/10'
                        : 'text-cream/60 hover:text-gold hover:bg-gold/10'
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${likedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">Thích</span>
                  </button>
                  
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-cream/60 hover:text-gold hover:bg-gold/10 transition-all duration-300">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Bình luận</span>
                  </button>
                  
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-cream/60 hover:text-gold hover:bg-gold/10 transition-all duration-300">
                    <Share2 className="w-5 h-5" />
                    <span className="text-sm font-medium">Chia sẻ</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Follow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-cream/60 font-body mb-4">
            Theo dõi chúng tôi để không bỏ lỡ những cập nhật mới nhất
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1877F2]/20 hover:bg-[#1877F2]/30 border border-[#1877F2]/50 flex items-center justify-center text-[#1877F2] transition-all duration-300 hover:scale-110"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-pink-500/50 flex items-center justify-center text-pink-400 transition-all duration-300 hover:scale-110"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
