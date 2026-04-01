import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { X } from 'lucide-react';

const galleryImages = [
  { src: '/images/salon-work.jpg', alt: 'Professional Hair Styling', category: 'Coiffure' },
  { src: '/images/gallery-1.jpg', alt: 'Professional Makeup', category: 'Maquillage' },
  { src: '/images/gallery-2.jpg', alt: 'Nail Art', category: 'Onglerie' },
  { src: '/images/gallery-3.jpg', alt: 'Eyelash Extensions', category: 'Cils' },
  { src: '/images/gallery-4.jpg', alt: 'Microblading', category: 'Microblading' },
  { src: '/images/gallery-5.jpg', alt: 'Bridal Hair', category: 'Coiffure' },
  { src: '/images/gallery-6.jpg', alt: 'Skincare Treatment', category: 'Soins' },
  { src: '/images/hero-bg.jpg', alt: 'Our Salon', category: 'Salon' },
];

export default function Gallery() {
  const { ref, isInView } = useInView();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-soft-pink/20 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.3em] mb-3">
            Notre travail
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Galerie
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-dark to-gold mx-auto rounded-full" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              } ${isInView ? 'animate-scale-in' : 'opacity-0'}`}
              style={{
                animationDelay: `${index * 0.1}s`,
                opacity: isInView ? undefined : 0,
              }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className={`aspect-square ${index === 0 ? 'md:aspect-auto md:h-full' : ''}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                <span className="text-gold text-xs uppercase tracking-wider font-semibold">
                  {image.category}
                </span>
                <span className="text-white font-heading text-lg font-semibold mt-1">
                  {image.alt}
                </span>
              </div>
              {/* Corner accent */}
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/0 group-hover:border-gold/80 transition-all duration-500 rounded-tr-lg" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/0 group-hover:border-gold/80 transition-all duration-500 rounded-bl-lg" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
