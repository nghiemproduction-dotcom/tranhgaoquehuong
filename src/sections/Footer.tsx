import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Wheat,
  Heart,
  Facebook,
  Instagram,
  Youtube
} from 'lucide-react';
import { contactInfo, footerData, socialLinks } from '@/data/storeData';

export default function Footer() {
  return (
    <footer className="relative bg-navy-deep overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 rice-pattern opacity-10" />

      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <Wheat className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <span className="text-gold font-serif text-lg tracking-wider font-semibold block">
                    TRANH GẠO
                  </span>
                  <span className="text-gold/70 font-serif text-xs tracking-[0.2em]">
                    QUÊ HƯƠNG
                  </span>
                </div>
              </div>
              
              <p className="text-cream/60 font-body text-sm leading-relaxed mb-6">
                {footerData.about}
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-navy-light border border-gold/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-navy-light border border-gold/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-navy-light border border-gold/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-gold font-serif text-lg mb-6">Liên Kết Nhanh</h4>
              <ul className="space-y-3">
                {footerData.quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-cream/60 hover:text-gold font-body text-sm transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-gold font-serif text-lg mb-6">Dịch Vụ</h4>
              <ul className="space-y-3">
                {footerData.services.map((service, index) => (
                  <li key={index}>
                    <Link
                      to={service.href}
                      className="text-cream/60 hover:text-gold font-body text-sm transition-colors duration-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info & QR Code */}
            <div>
              <h4 className="text-gold font-serif text-lg mb-6">Liên Hệ</h4>
              
              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-cream/60 font-body text-sm">
                    {contactInfo.address}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-cream/60 font-body text-sm">
                    {contactInfo.phone}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-cream/60 font-body text-sm">
                    {contactInfo.email}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-cream/60 font-body text-sm">
                    {contactInfo.workingHours}
                  </span>
                </li>
              </ul>

              {/* QR Code */}
              <div className="p-4 bg-navy-light rounded-lg border border-gold/20">
                <p className="text-gold font-body text-sm text-center mb-3">
                  Quét mã ủng hộ quỹ
                </p>
                <div className="aspect-square bg-cream/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 rounded-lg bg-gold/10 border-2 border-dashed border-gold/30 flex items-center justify-center">
                      <span className="text-gold/50 text-xs">QR</span>
                    </div>
                    <span className="text-cream/40 text-xs">Momo/VNPay</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-gold/10">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 font-body text-sm text-center sm:text-left">
              {footerData.copyright}
            </p>
            <p className="text-cream/40 font-body text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Vietnam
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
