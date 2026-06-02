import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function MentionsLegalesPage() {
  const lastUpdate = '06/04/2026'

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Mentions légales</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Informations légales relatives au site de la Clinique Louis Pasteur de Boko.
          </p>
          <p className="text-sm text-blue-100 mt-4">Dernière mise à jour : {lastUpdate}</p>
        </div>
      </section>

      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-gray max-w-none">
              <h2>1. Éditeur du site</h2>
              <p>
                <strong>Clinique Louis Pasteur de Boko</strong>
                <br />
                Téléphone : <strong>(+237) 674 517 410 / 699 869 159</strong>
                <br />
                Email : <strong>contact@clinique-louis-pasteur-de-boko.com</strong>
                <br />
                Adresse : <strong>Tradex BOKO lieu dit Carrefour St Tropez, Douala</strong>
              </p>

              <h2>2. Directeur de publication</h2>
              <p>
                Le directeur de publication est le responsable de la Clinique Louis Pasteur de Boko (à compléter : nom et
                fonction si vous souhaitez l’afficher).
              </p>

              <h2>3. Hébergement</h2>
              <p>
                Hébergeur : <strong>Vercel</strong>
                <br />
                Adresse : <strong>Tradex BOKO lieu dit Carrefour St Tropez, Douala</strong>
              </p>

              <h2>4. Propriété intellectuelle</h2>
              <p>
                L’ensemble des contenus présents sur ce site (textes, images, logo, mise en page) est protégé. Toute
                reproduction ou utilisation non autorisée est interdite, sauf accord préalable.
              </p>

              <h2>5. Responsabilité médicale</h2>
              <p>
                Les informations présentes sur le site sont fournies à titre informatif et ne remplacent pas une consultation
                médicale. En cas de symptômes ou d’urgence, contactez directement un professionnel de santé ou les services
                d’urgence.
              </p>

              <h2>6. Données personnelles</h2>
              <p>
                Pour en savoir plus sur la collecte et l’utilisation de vos données, consultez notre page{' '}
                <strong>Politique de confidentialité</strong>.
              </p>

              <h2>7. Contact</h2>
              <p>
                Pour toute question, vous pouvez nous contacter :
                <br />
                Email : <strong>contact@clinique-louis-pasteur-de-boko.com</strong>
                <br />
                Téléphone : <strong>(+237) 674 517 410 / 699 869 159</strong>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}