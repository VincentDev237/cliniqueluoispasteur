import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Gallery } from '@/components/gallery'
import { Award, Users, Clock, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À Propos - Clinique Louis Pasteur Boko',
  description: 'Découvrez l\'histoire, la mission et les valeurs de la Clinique Louis Pasteur. Une équipe médicale professionnelle et dévouée depuis des années.',
  keywords: ['à propos', 'clinique', 'équipe médicale', 'professionnels', 'histoire'],
  openGraph: {
    title: 'À Propos - Clinique Louis Pasteur',
    description: 'Notre histoire, notre équipe et notre engagement envers votre santé',
  },
}

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">À Propos de Nous</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Découvrez l&apos;histoire, les valeurs et la mission de La Clinique Louis Pasteur.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                  Notre Histoire
                </h2>
                <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                  La Clinique Louis Pasteur a été fondée avec une vision simple : offrir aux patients un accès à des soins médicaux de qualité supérieure dans un environnement accueillant et professionnel.
                </p>
                <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                  Au fil des années, nous avons étendu nos services pour couvrir une large gamme de spécialités médicales, tout en maintenant notre engagement inébranlable envers l&apos;excellence et le bien-être de nos patients.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Aujourd&apos;hui, nous sommes fiers d&apos;être l&apos;un des centres médicaux les plus modernes et les plus complets de la région.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Certifications</h3>
                      <p className="text-sm text-muted-foreground">
                        Tous nos services sont certifiés et conformes aux normes médicales internationales.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Équipe</h3>
                      <p className="text-sm text-muted-foreground">
                        Plus de 50 professionnels de santé qualifiés et expérimentés.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <Heart size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Mission</h3>
                      <p className="text-sm text-muted-foreground">
                        Soigner avec compassion et améliorer la santé de nos patients.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-secondary/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              Nos Valeurs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Excellence',
                  description: 'Nous nous engageons à fournir les meilleurs soins médicaux possibles.',
                },
                {
                  title: 'Intégrité',
                  description: 'Transparence et honnêteté dans toutes nos interactions.',
                },
                {
                  title: 'Compassion',
                  description: 'Écoute et empathie pour chaque patient et sa famille.',
                },
                {
                  title: 'Innovation',
                  description: 'Adoption continue des avancées technologiques médicales.',
                },
              ].map((value, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-border text-center">
                  <h3 className="font-bold text-xl text-foreground mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              En Chiffres
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  number: 'plusieurs',
                  label: 'Années d\'expérience',
                  icon: Clock,
                },
                {
                  number: '50+',
                  label: 'Professionnels de santé',
                  icon: Users,
                },
                {
                  number: '10,000+',
                  label: 'Patients satisfaits',
                  icon: Heart,
                },
                {
                  number: '8',
                  label: 'Spécialités médicales',
                  icon: Award,
                },
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-white p-8 rounded-lg border border-border text-center hover:shadow-lg transition-shadow">
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24 bg-secondary/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
              Notre Équipe
            </h2>
            <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
              Des professionnels qualifiés et dévoulés, toujours prêts à vous offrir le meilleur service médical.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  specialty: 'Médecin Généraliste',
                  experience: '15 ans d\'expérience',
                },
                {
                  specialty: 'Ophtalmologue',
                  experience: '12 ans d\'expérience',
                },
                {
                  specialty: 'Dentiste',
                  experience: '10 ans d\'expérience',
                },
              ].map((member, index) => (
                <div key={index} className="bg-white p-8 rounded-lg border border-border text-center hover:shadow-lg transition-shadow">
                  <div className="w-20 h-20 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    D{index + 1}
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{member.specialty}</h3>
                  <p className="text-sm text-muted-foreground">{member.experience}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <Gallery />

        {/* Mission Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-8 md:p-12 rounded-lg border border-primary/20">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
                Notre Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                La Clinique Louis Pasteur s&apos;engage à offrir des soins médicaux complets et de haute qualité, accessibles et compassionnels. Nous nous dédions à la prévention, au diagnostic précis et au traitement efficace de toutes les conditions de santé.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Notre vision est d&apos;être le centre médical de référence reconnu pour son excellence, son innovation et son dévouement envers le bien-être de chaque patient.
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
