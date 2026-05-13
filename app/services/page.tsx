import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServicesGrid } from '@/components/services-grid'
import { Eye, Microscope, Smile, Stethoscope, Zap, Heart, Dumbbell, Users, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nos Services Médicaux - Clinique Louis Pasteur Boko',
  description: 'Découvrez tous nos services : Ophtalmologie, Cabinet Dentaire, Laboratoire, Échographie, Kinésithérapie, Maternité et bien d\'autres spécialités médicales.',
  keywords: ['services médicaux', 'ophtalmologie', 'dentiste', 'laboratoire', 'échographie', 'kinésithérapie', 'Boko'],
  openGraph: {
    title: 'Nos Services Médicaux - Clinique Louis Pasteur',
    description: 'Consultez tous nos services médicaux spécialisés et professionnels',
  },
}

const serviceDetails = [
  {
    title: 'Ophtalmologie',
    description: 'Notre département d\'ophtalmologie offre une prise en charge complète des maladies des yeux avec équipements dernier cri.',
    details: [
      'Examen de la vue et prescription de lunettes',
      'Diagnostic et traitement des cataractes',
      'Traitement du glaucome',
      'Chirurgie réfractive (LASIK)',
      'Rétinopathie diabétique',
    ],
    icon: Eye,
  },
  {
    title: 'Cabinet Dentaire',
    description: 'Soins dentaires complets pour toute la famille dans un environnement moderne et confortable.',
    details: [
      'Nettoyage et détartrage',
      'Détection et traitement des caries',
      'Détartrage et nettoyage dentaire',
      'Esthétique dentaire',
      'Détection précoce du cancer buccal',
    ],
    icon: Smile,
  },
  {
      title: 'Ophtalmologie',
      description:
        "Notre département d'ophtalmologie offre une prise en charge complète des maladies des yeux avec des équipements modernes.",
      details: [
        'Examen de la vue et prescription de lunettes',
        'Fond d’œil et dépistage des maladies rétiniennes',
        'Diagnostic et prise en charge des cataractes',
        'Suivi et traitement du glaucome',
        'Prise en charge de la sécheresse oculaire et des allergies',
        'Urgences ophtalmologiques (douleur, rougeur, baisse de vision)',
      ],
      icon: Eye,
    },
    {
      title: 'Maladies des Yeux',
      description:
        'Consultations spécialisées pour les pathologies oculaires (cornée, rétine, inflammation) avec suivi rapproché.',
      details: [
        'Bilan des yeux rouges et inflammations (conjonctivite, uvéite)',
        'Dépistage et suivi de la rétinopathie diabétique',
        'Prise en charge des troubles de la cornée (kératites, cicatrices)',
        'Évaluation des troubles de la vision nocturne et floue',
        'Suivi des troubles de la tension oculaire',
        'Orientation et préparation aux actes/chirurgies si nécessaire',
      ],
      icon: Zap,
    },
    {
      title: 'Cabinet Dentaire',
      description:
        'Soins dentaires complets pour toute la famille dans un environnement moderne et confortable.',
      details: [
        'Consultation et diagnostic (douleurs dentaires, caries)',
        'Détartrage, polissage et prévention',
        'Traitement des caries (restaurations/obturations)',
        'Traitement des infections (abcès) et soins des gencives',
        'Soins esthétiques (blanchiment, conseils d’hygiène)',
        'Conseils personnalisés et suivi régulier',
      ],
      icon: Smile,
    },
    {
      title: 'Laboratoire',
      description:
        'Analyses médicales fiables pour le diagnostic, le suivi et la prévention, avec procédures de prélèvement sécurisées.',
      details: [
        'Analyses sanguines (NFS, glycémie, cholestérol, etc.)',
        'Bilan infectieux selon prescription médicale',
        'Examens d’urines et dépistages',
        'Tests de grossesse et bilans hormonaux (selon disponibilité)',
        'Prélèvements et conseils de préparation (à jeun, horaires)',
        'Remise des résultats et orientation si anomalie détectée',
      ],
      icon: Microscope,
    },
    {
      title: 'Échographie',
      description:
        'Imagerie échographique pour explorer les organes, la grossesse et les douleurs, avec comptes rendus clairs.',
      details: [
        'Échographie abdominale (foie, reins, vésicule, etc.)',
        'Échographie pelvienne et gynécologique',
        'Échographie obstétricale (suivi de grossesse)',
        'Échographie des parties molles (selon indication)',
        'Préparation à l’examen (vessie pleine, jeûne selon cas)',
        'Compte rendu et recommandations après examen',
      ],
      icon: Heart,
    },
    {
      title: 'Maternité',
      description:
        'Suivi complet de la femme enceinte, de la consultation prénatale à l’accouchement, avec accompagnement bienveillant.',
      details: [
        'Consultations prénatales et suivi de grossesse',
        'Conseils nutritionnels et prévention (anémie, HTA, diabète gestationnel)',
        'Suivi du bien-être maternel et du bébé',
        'Préparation à l’accouchement et conseils post-partum',
        'Suivi après accouchement (maman et nouveau-né)',
        'Orientation rapide en cas de signes d’alerte',
      ],
      icon: Users,
    },
    {
      title: 'Kinésithérapie',
      description:
        'Rééducation fonctionnelle et prise en charge de la douleur, avec programmes personnalisés adaptés à votre situation.',
      details: [
        'Rééducation après traumatisme (entorse, fracture) sur prescription',
        'Lombalgies, cervicalgies et douleurs articulaires',
        'Renforcement musculaire et mobilité',
        'Rééducation post-opératoire (selon indication)',
        'Conseils posturaux et exercices à domicile',
        'Suivi de progression et adaptation du programme',
      ],
      icon: Dumbbell,
    },
    {
      title: 'Médecine Générale',
      description:
        'Consultations pour prévention, diagnostic et suivi médical, avec orientation vers les spécialistes si nécessaire.',
      details: [
        'Consultation générale (fièvre, toux, douleurs, fatigue)',
        'Suivi des maladies chroniques (HTA, diabète, etc.)',
        'Bilans de santé et dépistages',
        'Certificats médicaux (selon réglementation) et conseils',
        'Vaccination et prévention (selon disponibilité)',
        'Orientation vers un spécialiste et suivi après résultats',
      ],
      icon: Stethoscope,
    },
]

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nos Services</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Une gamme complète de services médicaux pour tous vos besoins de santé, offerts par une équipe professionnelle et dévouée.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        {/* Services Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-12 text-foreground">
              Toutes nos Spécialités
            </h2>
            <ServicesGrid />
          </div>
        </section>

        {/* Detailed Services */}
        <section className="py-16 md:py-24 bg-secondary/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">
              Détails des Services
            </h2>

            {serviceDetails.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className="mb-12 bg-white rounded-lg border border-border p-8 last:mb-0">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={32} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground">{service.title}</h3>
                      <p className="text-muted-foreground mt-2">{service.description}</p>
                    </div>
                  </div>

                  <h4 className="font-bold text-lg text-foreground mb-4">Ce que nous proposons:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* Service Features */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              Pourquoi choisir nos Services?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Clock,
                  title: 'Disponibilité',
                  description: 'Horaires flexibles adaptés à votre emploi du temps.',
                },
                {
                  icon: MapPin,
                  title: 'Localisation',
                  description: 'Situé au centre-ville pour un accès facile.',
                },
                {
                  icon: Heart,
                  title: 'Accueil Bienveillant',
                  description: 'Personnel attentif à votre confort et bien-être.',
                },
                {
                  icon: Users,
                  title: 'Équipe Expérimentée',
                  description: 'Spécialistes qualifiés dans leurs domaines respectifs.',
                },
                {
                  icon: Zap,
                  title: 'Équipements Modernes',
                  description: 'Technologies médicales dernière génération.',
                },
                {
                  icon: Stethoscope,
                  title: 'Suivi Personnalisé',
                  description: 'Prise en charge individualisée et adaptée.',
                },
              ].map((feature, index) => {
                const FeatureIcon = feature.icon
                return (
                  <div key={index} className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow text-center">
                    <FeatureIcon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-bold text-lg text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Appointment Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à nous consulter?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Prenez rendez-vous en ligne ou appelez-nous. Notre équipe est prête à vous accueillir.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
                Prendre rendez-vous
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition-colors">
                (+237) 6 99 99 99 99
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
              Questions Fréquemment Posées
            </h2>

            <div className="space-y-6">
              {[
                {
                  question: 'Comment prendre rendez-vous?',
                  answer: 'Vous pouvez prendre rendez-vous en ligne via notre site web, par téléphone, ou en nous visitant directement à la clinique.',
                },
                {
                  question: 'Quels sont les tarifs des consultations?',
                  answer: 'Nos tarifs varient selon le service et le spécialiste. Nous offrons des tarifs transparents sans surprises. Contactez-nous pour plus d\'informations.',
                },
                {
                  question: 'Acceptez-vous les assurances?',
                  answer: 'Oui, nous acceptons la plupart des assurances santé. Veuillez vérifier auprès de votre compagnie d\'assurance ou nous contacter directement.',
                },
                {
                  question: 'Quelle est la durée d\'une consultation standard?',
                  answer: 'Une consultation standard dure entre 15 et 30 minutes selon le type de consultation et les besoins du patient.',
                },
              ].map((item, index) => (
                <details key={index} className="bg-white p-6 rounded-lg border border-border cursor-pointer hover:border-primary transition-colors">
                  <summary className="font-bold text-foreground flex items-center justify-between">
                    {item.question}
                    <span className="text-primary">+</span>
                  </summary>
                  <p className="text-muted-foreground mt-4">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
