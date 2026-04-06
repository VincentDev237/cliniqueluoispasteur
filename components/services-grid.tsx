import { Eye, Microscope, Smile, Stethoscope, Zap, Heart, Dumbbell, Users } from 'lucide-react'

const services = [
  {
    title: 'Ophtalmologie',
    description: 'Diagnostic et traitement des maladies des yeux avec les dernières technologies.',
    icon: Eye,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Maladies des Yeux',
    description: 'Spécialistes en traitement des pathologies oculaires complexes.',
    icon: Zap,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Cabinet Dentaire',
    description: 'Soins dentaires complets: détartrage, détection, détartrage et esthétique.',
    icon: Smile,
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Laboratoire',
    description: 'Analyses biologiques et tests de diagnostic rapides et fiables.',
    icon: Microscope,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Échographie',
    description: 'Examens échographiques de haute qualité pour tous les types d\'imagerie.',
    icon: Heart,
    color: 'bg-pink-50 text-pink-600',
  },
  {
    title: 'Maternité',
    description: 'Suivi de grossesse et accouchement avec équipe expérimentée et bienveillante.',
    icon: Users,
    color: 'bg-rose-50 text-rose-600',
  },
  {
    title: 'Kinésithérapie',
    description: 'Rééducation et réadaptation physique personnalisées pour chaque patient.',
    icon: Dumbbell,
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    title: 'Médecine Générale',
    description: 'Consultations générales pour prévention, diagnostic et suivi médical.',
    icon: Stethoscope,
    color: 'bg-indigo-50 text-indigo-600',
  },
]

export function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service) => {
        const Icon = service.icon
        return (
          <div
            key={service.title}
            className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
              <Icon size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">{service.title}</h3>
            <p className="text-sm text-muted-foreground">{service.description}</p>
          </div>
        )
      })}
    </div>
  )
}
