import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServicesGrid } from '@/components/services-grid'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Bienvenue à La Clinique Louis Pasteur de Boko
            </h1>
            <p className="text-lg md:text-xl mb-8 text-blue-100 text-pretty">
              Votre centre médical de référence pour des soins complets et professionnels. Nous vous accueillons avec dévouement et expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors w-fit"
              >
                Découvrir nos services <ArrowRight size={20} />
              </Link>
              <button className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition-colors w-fit">
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-secondary/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-lg">
            Depuis des années, nous sommes le choix des patients qui recherchent l&apos;excellence médicale.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Équipe Professionnelle',
                description: 'Médecins qualifiés et expérimentés dans toutes les spécialités',
              },
              {
                title: 'Équipements Modernes',
                description: 'Utilisation de technologies médicales dernière génération',
              },
              {
                title: 'Accueil Bienveillant',
                description: 'Personnel attentif à votre bien-être et votre confort',
              },
              {
                title: 'Horaires Flexibles',
                description: 'Disponibilité adaptée à votre emploi du temps',
              },
              {
                title: 'Suivi Personnalisé',
                description: 'Prise en charge individualisée pour chaque patient',
              },
              {
                title: 'Prix Transparents',
                description: 'Tarification claire sans surprises',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 size={24} className="text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Nos Services
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-lg">
            Une large gamme de services médicaux pour répondre à tous vos besoins de santé.
          </p>

          <ServicesGrid />

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
            >
              Voir tous les services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Besoin d&apos;une consultation ?</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Notre équipe est prête à vous accueillir. Contactez-nous ou prenez rendez-vous en ligne dès aujourd&apos;hui.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
              Prendre rendez-vous
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition-colors">
              Nous appeler
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
