import { Sparkles } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon, LocationIcon } from './Icons';

const INSTAGRAM = 'https://www.instagram.com/beauty_tunisien_center/';
const WHATSAPP = 'https://wa.me/212642737390';
const LOCATION =
  'https://www.google.com/maps/place/residence+les+fleurs/data=!4m2!3m1!1s0x0:0x9ca3d7d7650ab5a3?sa=X&ved=1t:2428&ictx=111';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Beauty Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-dark/20 to-gold/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="animate-fade-in-up mb-6">
          <img
            src="/images/logo.png"
            alt="Beauty Tunisien Center"
            className="w-28 h-28 sm:w-36 sm:h-36 mx-auto object-contain rounded-full shadow-2xl border-2 border-gold/40"
          />
        </div>

        {/* Brand Name */}
        <h1
          className="animate-fade-in-up delay-200 font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 tracking-wide"
          style={{ opacity: 0 }}
        >
          Beauty Tunisien Center
        </h1>

        {/* Decorative Line */}
        <div
          className="animate-fade-in-up delay-300 flex items-center justify-center gap-3 mb-6"
          style={{ opacity: 0 }}
        >
          <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-gold" />
          <Sparkles className="text-gold w-5 h-5" />
          <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* Slogan */}
        <p
          className="animate-fade-in-up delay-400 font-heading text-xl sm:text-2xl md:text-3xl text-gold-light italic mb-10"
          style={{ opacity: 0 }}
        >
          Reveal Your Beauty with Professional Care
        </p>

        {/* Buttons */}
        <div
          className="animate-fade-in-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ opacity: 0 }}
        >
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white font-semibold text-sm uppercase tracking-wider shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <InstagramIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Instagram
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-sm uppercase tracking-wider shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <WhatsAppIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            WhatsApp
          </a>
          <a
            href={LOCATION}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark to-gold text-white font-semibold text-sm uppercase tracking-wider shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <LocationIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Location
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}
