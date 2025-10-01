import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Section from '@/components/common/Section';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--burgundy-dark)] via-[var(--burgundy)] to-[var(--burgundy-light)] opacity-90" />

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)'
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          {/* Logo Placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md border-4 border-white/30 flex items-center justify-center">
              <span className="text-6xl font-bold text-white">I</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            ISIC-HELHa Mons
          </h1>

          <p className="text-xl md:text-2xl mb-4 font-medium text-white/90">
            Institut Supérieur Industriel Catholique
          </p>

          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-white/80">
            Cercle étudiant de la HELHa Mons - Tradition, Folklore et Convivialité
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/le-cercle/histoire" variant="primary" size="lg">
              Découvrir notre histoire
            </Button>
            <Button href="/evenements" variant="outline" size="lg">
              Nos événements
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Quick Presentation */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--black)] mb-6">
            Bienvenue à l&apos;ISIC
          </h2>
          <p className="text-lg text-[var(--gray-dark)] leading-relaxed mb-8">
            Le cercle ISIC-HELHa est le cercle étudiant de l&apos;Institut Supérieur Industriel
            Catholique à Mons. Fondé sur des valeurs de tradition, de folklore et de convivialité,
            nous perpétuons l&apos;esprit estudiantin montois depuis des décennies.
          </p>
          <div className="flex flex-wrap gap-8 justify-center items-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--burgundy)]">4</div>
              <div className="text-sm text-[var(--gray-dark)] mt-1">Régionales</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--burgundy)]">100+</div>
              <div className="text-sm text-[var(--gray-dark)] mt-1">Membres actifs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--burgundy)]">50+</div>
              <div className="text-sm text-[var(--gray-dark)] mt-1">Années d&apos;histoire</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Upcoming Events Preview */}
      <Section className="bg-[var(--gray-light)]">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--black)] mb-4">
            Prochains Événements
          </h2>
          <p className="text-lg text-[var(--gray-dark)]">
            Ne manquez pas nos événements à venir
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder Events */}
          <Card
            type="event"
            title="Soirée de Rentrée 2024"
            description="Rejoignez-nous pour la soirée de rentrée au bar ISIC. Musique, ambiance et nouvelles rencontres garanties !"
            image="/assets/events/placeholder-1.jpg"
            href="/evenements"
          />
          <Card
            type="event"
            title="Cantus d'Octobre"
            description="Venez chanter les classiques du folklore estudiantin lors de notre cantus mensuel."
            image="/assets/events/placeholder-2.jpg"
            href="/evenements"
          />
          <Card
            type="event"
            title="Bleusaille 2024"
            description="Baptême folklorique pour les nouveaux étudiants. Une expérience inoubliable !"
            image="/assets/events/placeholder-3.jpg"
            href="/folklore/bleusaille"
          />
        </div>

        <div className="text-center mt-12">
          <Button href="/evenements" variant="primary" size="md">
            Voir tous les événements
          </Button>
        </div>
      </Section>

      {/* CTA Section - Bar ISIC */}
      <Section className="bg-[var(--black)] text-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Découvrez le Bar ISIC
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Notre bar étudiant situé à la HELHa Mons est le point de rencontre
              incontournable pour tous les étudiants. Ambiance chaleureuse, tarifs
              étudiants et événements réguliers.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[var(--burgundy)] rounded-full" />
                <span>Chaussée de Binche 159, 7000 Mons</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[var(--burgundy)] rounded-full" />
                <span>Ouvert du mardi au vendredi</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[var(--burgundy)] rounded-full" />
                <span>Tarifs étudiants avantageux</span>
              </li>
            </ul>
            <Button href="/bar" variant="primary" size="lg">
              En savoir plus
            </Button>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden bg-[var(--gray-dark)]">
            {/* Placeholder Image */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
              <span className="text-6xl">🍺</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Social Media CTA */}
      <Section className="bg-gradient-to-br from-[var(--burgundy)] to-[var(--burgundy-dark)] text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Suivez-nous sur les réseaux
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
          Restez informés de tous nos événements, photos et actualités en nous
          suivant sur Instagram et Facebook !
        </p>
        <div className="flex gap-6 justify-center">
          <a
            href="https://www.instagram.com/cercle_isic/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-[var(--burgundy)] rounded-lg font-bold hover:scale-105 transition-transform flex items-center gap-3"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Instagram
          </a>
        </div>
      </Section>
    </>
  );
}
