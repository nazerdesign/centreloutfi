import { useInView } from '../hooks/useInView';
import {
  GraduationCap,
  Sparkles,
  Gem,
  Eye,
  Pen,
  Heart,
  Scissors,
} from 'lucide-react';

const services = [
  {
    icon: GraduationCap,
    title: 'Formations Certifiantes',
    description:
      'Des formations professionnelles certifiantes dans tous les domaines de la beauté avec des techniques modernes.',
    color: 'from-purple-400 to-purple-600',
  },
  {
    icon: Sparkles,
    title: 'Maquillage & Coiffure Pro',
    description:
      'Maquillage professionnel et coiffure pour mariées, événements spéciaux et séances photo.',
    color: 'from-pink-400 to-rose',
  },
  {
    icon: Gem,
    title: 'Onglerie (Gel & Vernis)',
    description:
      'Pose de gel, vernis permanent, nail art et soins des ongles avec les meilleures techniques.',
    color: 'from-red-400 to-red-600',
  },
  {
    icon: Eye,
    title: 'Extensions de Cils',
    description:
      'Extensions de cils volume russe, classique et hybride pour un regard captivant.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Pen,
    title: 'Microblading & Microshading',
    description:
      'Techniques de maquillage semi-permanent pour des sourcils parfaitement dessinés.',
    color: 'from-gold-dark to-gold',
  },
  {
    icon: Heart,
    title: 'Soins Esthétiques',
    description:
      'Soins du visage, traitements anti-âge, hydratation profonde et soins de la peau personnalisés.',
    color: 'from-green-400 to-green-600',
  },
  {
    icon: Scissors,
    title: 'Coupe & Coloration',
    description:
      'Coupes tendance, colorations professionnelles, balayage et techniques de coloration modernes.',
    color: 'from-orange-400 to-orange-600',
  },
];

export default function Services() {
  const { ref, isInView } = useInView();

  return (
    <section id="services" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-rose-light/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-20 right-0 w-60 h-60 bg-gold-light/10 rounded-full translate-x-1/3" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.3em] mb-3">
            Ce que nous offrons
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Nos Services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-dark to-gold mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-blush/30 ${
                  isInView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  opacity: isInView ? undefined : 0,
                }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold text-charcoal mb-3 group-hover:text-gold-dark transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-warm-gray text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-5 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-gold-dark to-gold transition-all duration-500 rounded-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
