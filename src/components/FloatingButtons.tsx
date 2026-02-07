import { motion } from 'framer-motion';
import { socialLinks } from '@/data/storeData';

// Zalo Icon Component
const ZaloIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-6 h-6"
  >
    <path d="M12.49 10.272l-.536.267c-.933.467-1.871.933-2.805 1.4-1.036.517-2.072 1.036-3.108 1.553-.089.044-.179.089-.268.134-.179.089-.313.045-.402-.134-.045-.089-.089-.179-.134-.268-.268-.536-.536-1.071-.804-1.607-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134 1.251-.625 2.501-1.251 3.752-1.876.536-.268 1.071-.536 1.607-.804.179-.089.313-.045.402.134.179.358.358.715.536 1.071.045.089.089.179.134.268.045.089.045.179-.044.268zm-2.323 3.214c.313-.156.625-.313.938-.469.313-.156.625-.313.938-.469.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-1.116.558-2.232 1.116-3.348 1.674-.089.045-.179.089-.268.134-.179.089-.313.045-.402-.134-.134-.268-.268-.536-.402-.804-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134.313-.156.625-.313.938-.469.179-.089.358-.179.536-.268.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-.313.156-.625.313-.938.469zm4.911-6.428c-.313.156-.625.313-.938.469-.313.156-.625.313-.938.469-.179.089-.313.045-.402-.134-.134-.268-.268-.536-.402-.804-.089-.179-.045-.313.134-.402.089-.045.179-.089.268-.134 1.116-.558 2.232-1.116 3.348-1.674.089-.045.179-.089.268-.134.179-.089.313-.045.402.134.134.268.268.536.402.804.089.179.045.313-.134.402-.089.045-.179.089-.268.134-.313.156-.625.313-.938.469z"/>
  </svg>
);

// Messenger Icon Component
const MessengerIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-6 h-6"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12c0 2.54.94 4.86 2.5 6.64L2 22l3.64-2.5A9.91 9.91 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1.14 13.5l-2.58-2.76-5.04 2.76 5.54-5.86 2.64 2.76 4.98-2.76-5.54 5.86z"/>
  </svg>
);

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Zalo Button */}
      <motion.a
        href={socialLinks.zalo}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative"
      >
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-zalo animate-ping opacity-20" />
        <span className="absolute inset-0 rounded-full bg-zalo animate-pulse opacity-40" />
        
        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-zalo shadow-lg flex items-center justify-center text-white transition-all duration-300 group-hover:shadow-zalo/50 group-hover:shadow-xl">
          <ZaloIcon />
        </div>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-navy-deep border border-zalo/30 rounded-lg text-white text-sm font-body whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat Zalo
        </span>
      </motion.a>

      {/* Messenger Button */}
      <motion.a
        href={socialLinks.messenger}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative"
      >
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-gold animate-ping opacity-20" />
        <span className="absolute inset-0 rounded-full bg-gold animate-pulse opacity-40" />
        
        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-dark shadow-lg flex items-center justify-center text-navy-deep transition-all duration-300 group-hover:shadow-gold/50 group-hover:shadow-xl">
          <MessengerIcon />
        </div>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-navy-deep border border-gold/30 rounded-lg text-white text-sm font-body whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Messenger
        </span>
      </motion.a>
    </div>
  );
}
