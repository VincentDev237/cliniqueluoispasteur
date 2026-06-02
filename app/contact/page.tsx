import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Mail, Phone, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nous Contacter - Clinique Louis Pasteur Boko',
  description: 'Contactez la Clinique Louis Pasteur Boko : numéro de téléphone, email, adresse. Prenez rendez-vous facilement.',
  keywords: ['contact', 'clinique', 'téléphone', 'rendez-vous', 'adresse'],
  openGraph: {
    title: 'Nous Contacter - Clinique Louis Pasteur',
    description: 'Contactez-nous pour prendre rendez-vous ou obtenir des informations',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contactez-nous</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Laissez-nous vos coordonnées et votre demande. Notre équipe vous recontacte rapidement.
          </p>
        </div>
      </section>

      <div className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* Form */}
              <div className="bg-white rounded-lg border border-border p-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Formulaire de contact</h2>
                <p className="text-muted-foreground mb-8">
                  Remplissez ce formulaire et nous vous contacterons.
                </p>

                {/* NOTE: sans backend, ce formulaire ne peut pas "envoyer".
                    Voir la section "Rendre le formulaire fonctionnel" ci-dessous. */}
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Nom</label>
                      <input
                        name="nom"
                        type="text"
                        autoComplete="name"
                        className="w-full rounded-lg border border-border px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Téléphone</label>
                      <input
                        name="telephone"
                        type="tel"
                        autoComplete="tel"
                        className="w-full rounded-lg border border-border px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="(+237) ..."
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email (optionnel)</label>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="w-full rounded-lg border border-border px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="vous@exemple.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Objet</label>
                    <input
                      name="objet"
                      type="text"
                      className="w-full rounded-lg border border-border px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Ex: Prise de rendez-vous, infos, résultats..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Votre message</label>
                    <textarea
                      name="message"
                      rows={6}
                      className="w-full rounded-lg border border-border px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Décrivez votre besoin (spécialité, disponibilité, symptômes, etc.)"
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
                    >
                      Envoyer la demande
                    </button>
                    <a
                      href="tel:+237699999999"
                      className="border border-border px-6 py-3 rounded-lg font-bold text-foreground hover:bg-secondary/10 transition-colors text-center"
                    >
                      Appeler maintenant
                    </a>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    En envoyant ce formulaire, vous acceptez d’être recontacté par la clinique.
                  </p>
                </form>
              </div>

              {/* Info */}
              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-border p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Informations</h2>

                  <ul className="space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 text-primary" size={18} />
                      <div>
                        <p className="font-medium text-foreground">Téléphone</p>
                        <p className="text-muted-foreground">(+237) 674 517 410 / 699 869 159 </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 text-primary" size={18} />
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <p className="text-muted-foreground">contact@clinique-louis-pasteur-de-boko.com</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 text-primary" size={18} />
                      <div>
                        <p className="font-medium text-foreground">Horaires</p>
                        <p className="text-muted-foreground">Lun - Ven: 8h00 - 19h00</p>
                        <p className="text-muted-foreground">Sam: 9h00 - 13h00</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 text-primary" size={18} />
                      <div>
                        <p className="font-medium text-foreground">Adresse</p>
                        <p className="text-muted-foreground">Tradex BOKO lieu dit Carrefour St Tropez, Douala</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 border border-primary/20">
                  <h3 className="font-bold text-foreground mb-2">Urgence ?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    En cas d’urgence vitale, rendez-vous au service d’urgence le plus proche ou appelez les secours.
                  </p>
                  <a
                    href="tel:+237699999999"
                    className="inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors w-full sm:w-auto"
                  >
                    Appeler la clinique
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}