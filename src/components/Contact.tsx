import { useInView } from '../hooks/useInView';
import { InstagramIcon, WhatsAppIcon, LocationIcon } from './Icons';
import { Phone, Clock, MapPin } from 'lucide-react';

const INSTAGRAM = 'https://www.instagram.com/beauty_tunisien_center/';
const WHATSAPP = 'https://wa.me/212642737390';
const LOCATION =
  'https://www.google.com/maps/place/residence+les+fleurs/data=!4m2!3m1!1s0x0:0x9ca3d7d7650ab5a3?sa=X&ved=1t:2428&ictx=111';

export default function Contact() {
  const { ref, isInView } = useInView();

  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-b from-cream to-blush relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gold-light/10 rounded-full translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-light/15 rounded-full -translate-x-1/2 translate-y-1/3" />

      <div ref={ref} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.3em] mb-3">
            Contactez-nous
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Restons en Contact
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-dark to-gold mx-auto rounded-full mb-6" />
          <p className="text-warm-gray text-lg max-w-2xl mx-auto">
            N'hésitez pas à nous contacter pour prendre rendez-vous ou pour toute information
            sur nos services et formations.
          </p>
        </div>

        {/* Contact Buttons */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.3s', opacity: isInView ? undefined : 0 }}
        >
          {/* Instagram */}
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blush/30 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <InstagramIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold text-charcoal mb-2 group-hover:text-purple-600 transition-colors">
              Instagram
            </h3>
            <p className="text-warm-gray text-sm">@beauty_tunisien_center</p>
            <div className="mt-4 inline-flex items-center gap-2 text-purple-500 font-semibold text-sm group-hover:gap-3 transition-all">
              Suivez-nous
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blush/30 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <WhatsAppIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold text-charcoal mb-2 group-hover:text-green-600 transition-colors">
              WhatsApp
            </h3>
            <p className="text-warm-gray text-sm">+212 642 737 390</p>
            <div className="mt-4 inline-flex items-center gap-2 text-green-500 font-semibold text-sm group-hover:gap-3 transition-all">
              Envoyez un message
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>

          {/* Location */}
          <a
            href={LOCATION}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blush/30 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-gold-dark to-gold flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <LocationIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold text-charcoal mb-2 group-hover:text-gold-dark transition-colors">
              Notre Adresse
            </h3>
            <p className="text-warm-gray text-sm">Résidence Les Fleurs, Casablanca</p>
            <div className="mt-4 inline-flex items-center gap-2 text-gold font-semibold text-sm group-hover:gap-3 transition-all">
              Voir sur Maps
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </a>
        </div>

        {/* Info Cards */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-6 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.5s', opacity: isInView ? undefined : 0 }}
        >
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-blush/30">
            <Phone className="w-6 h-6 text-gold flex-shrink-0" />
            <div>
              <p className="text-xs text-warm-gray uppercase tracking-wider">Téléphone</p>
              <p className="font-semibold text-charcoal">+212 642 737 390</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-blush/30">
            <Clock className="w-6 h-6 text-gold flex-shrink-0" />
            <div>
              <p className="text-xs text-warm-gray uppercase tracking-wider">Horaires</p>
              <p className="font-semibold text-charcoal">Lun - Sam: 9h - 19h</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-blush/30">
            <MapPin className="w-6 h-6 text-gold flex-shrink-0" />
            <div>
              <p className="text-xs text-warm-gray uppercase tracking-wider">Adresse</p>
              <p className="font-semibold text-charcoal">Casablanca, Maroc</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
