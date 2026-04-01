import { useInView } from '../hooks/useInView';
import { Award, Heart, Star } from 'lucide-react';

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-rose-light/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-light/10 rounded-full translate-x-1/3 translate-y-1/3" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.3em] mb-3">
            Qui sommes-nous
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            À Propos de Nous
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-dark to-gold mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div
            className={`${isInView ? 'animate-slide-in-left' : 'opacity-0'}`}
            style={{ animationDelay: '0.3s', opacity: isInView ? undefined : 0 }}
          >
            <div className="relative">
              <img
                src="/images/salon-work.jpg"
                alt="Professional Beauty Work"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-gold to-gold-light rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-center text-white">
                  <p className="text-3xl font-bold font-heading">10+</p>
                  <p className="text-xs uppercase tracking-wider">Ans d'expérience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div
            className={`${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s', opacity: isInView ? undefined : 0 }}
          >
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-6">
              L'Excellence en Beauté &{' '}
              <span className="gold-text">Formation Professionnelle</span>
            </h3>
            <p className="text-warm-gray leading-relaxed text-lg mb-8">
              Beauty Tunisien Center is a professional beauty and training center specializing in
              modern beauty techniques and certified courses. We combine Tunisian artistry with
              international standards to deliver exceptional results for our clients.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              Notre centre offre des formations certifiantes dans tous les domaines de la beauté,
              ainsi que des prestations professionnelles de haute qualité. Nous nous engageons à
              révéler la beauté unique de chaque personne.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-soft-pink/50">
                <Award className="w-8 h-8 text-gold mb-2" />
                <p className="font-semibold text-sm text-charcoal">Certifié</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-soft-pink/50">
                <Heart className="w-8 h-8 text-rose mb-2" />
                <p className="font-semibold text-sm text-charcoal">Passion</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-soft-pink/50">
                <Star className="w-8 h-8 text-gold mb-2" />
                <p className="font-semibold text-sm text-charcoal">Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
