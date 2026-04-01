import { InstagramIcon, WhatsAppIcon, LocationIcon } from './Icons';
import { Heart } from 'lucide-react';

const INSTAGRAM = 'https://www.instagram.com/beauty_tunisien_center/';
const WHATSAPP = 'https://wa.me/212642737390';
const LOCATION =
  'https://www.google.com/maps/place/residence+les+fleurs/data=!4m2!3m1!1s0x0:0x9ca3d7d7650ab5a3?sa=X&ved=1t:2428&ictx=111';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white relative overflow-hidden">
      {/* Top decorative border */}
      <div className="h-1 bg-gradient-to-r from-rose via-gold to-rose" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Logo & Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <img
                src="/images/logo.png"
                alt="Beauty Tunisien Center"
                className="w-14 h-14 object-contain rounded-full border border-gold/30"
              />
              <div>
                <h3 className="font-heading text-xl font-bold">Beauty Tunisien</h3>
                <p className="text-gold text-sm font-heading">Center</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Votre destination beauté à Casablanca. Formations certifiantes et prestations
              professionnelles.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold">Liens Rapides</h4>
            <nav className="flex flex-col gap-2">
              {['Accueil', 'À Propos', 'Services', 'Galerie', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${
                    link === 'Accueil'
                      ? 'hero'
                      : link === 'À Propos'
                      ? 'about'
                      : link.toLowerCase()
                  }`}
                  className="text-white/60 hover:text-gold transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Icons */}
          <div className="text-center md:text-right">
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold">Suivez-nous</h4>
            <div className="flex items-center gap-4 justify-center md:justify-end">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-pink-500 hover:via-purple-500 hover:to-orange-400 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-green-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={LOCATION}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              >
                <LocationIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Beauty Tunisien Center. Made with
            <Heart className="w-3.5 h-3.5 text-rose fill-rose" />
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
