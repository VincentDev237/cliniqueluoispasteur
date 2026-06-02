import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function PolitiqueDeConfidentialitePage() {
  const lastUpdate = '06/04/2026'

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Politique de confidentialité</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Cette politique explique comment La Clinique Louis Pasteur de Boko collecte, utilise et protège vos données.
          </p>
          <p className="text-sm text-blue-100 mt-4">Dernière mise à jour : {lastUpdate}</p>
        </div>
      </section>

      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-gray max-w-none">
              <h2>1. Qui sommes-nous ?</h2>
              <p>
                Le site “La Clinique Louis Pasteur de Boko” (le <strong>Site</strong>) est un site de présentation de services
                médicaux et de contact. Pour toute question relative à vos données, vous pouvez nous écrire à{' '}
                <strong>contact@clinique-louis-pasteur-de-boko.com</strong>.
              </p>

              <h2>2. Données que nous pouvons collecter</h2>
              <ul>
                <li>
                  <strong>Données de contact</strong> : nom, numéro de téléphone, email (si fourni), objet et message
                  lorsque vous nous contactez.
                </li>
                <li>
                  <strong>Données techniques</strong> : adresse IP, type d’appareil/navigateur, pages visitées, dates et
                  heures de navigation, informations de performance.
                </li>
              </ul>
              <p>
                <strong>Important</strong> : évitez de transmettre des informations médicales sensibles via un simple
                formulaire/ email si cela n’est pas nécessaire (ex : détails très personnels). En cas d’urgence, contactez
                directement la clinique ou les services d’urgence.
              </p>

              <h2>3. Finalités (pourquoi nous utilisons vos données)</h2>
              <ul>
                <li>
                  <strong>Répondre à vos demandes</strong> : vous recontacter, fournir des informations, organiser une
                  prise de rendez-vous.
                </li>
                <li>
                  <strong>Améliorer le Site</strong> : mesurer l’audience et comprendre l’utilisation (statistiques),
                  corriger des bugs, améliorer la sécurité.
                </li>
              </ul>

              <h2>4. Base légale (selon le contexte)</h2>
              <ul>
                <li>
                  <strong>Votre consentement</strong> lorsque vous nous envoyez volontairement vos informations.
                </li>
                <li>
                  <strong>Notre intérêt légitime</strong> à sécuriser le Site et à en améliorer le fonctionnement.
                </li>
              </ul>

              <h2>5. Cookies et mesure d’audience</h2>
              <p>
                Le Site peut utiliser des technologies de mesure d’audience. Dans votre projet, une mesure est activée en
                production via <strong>Google Analytics</strong> (statistiques de fréquentation).
              </p>
              <p>
                Vous pouvez limiter les cookies via les paramètres de votre navigateur. Selon la configuration, cela peut
                réduire certaines fonctionnalités de mesure.
              </p>

              <h2>6. Partage des données</h2>
              <p>
                Nous ne vendons pas vos données. Nous pouvons partager certaines informations uniquement si nécessaire :
              </p>
              <ul>
                <li>
                  <strong>Prestataires techniques</strong> (hébergement, analytics) strictement pour fournir et sécuriser le
                  service.
                </li>
                <li>
                  <strong>Obligations légales</strong> : si la loi l’exige (autorités compétentes).
                </li>
              </ul>

              <h2>7. Durée de conservation</h2>
              <ul>
                <li>
                  <strong>Demandes de contact</strong> : conservées le temps de traiter votre demande puis archivées ou
                  supprimées selon les besoins opérationnels.
                </li>
                <li>
                  <strong>Données techniques</strong> : conservées pour des durées limitées, principalement à des fins de
                  sécurité et de statistiques.
                </li>
              </ul>

              <h2>8. Sécurité</h2>
              <p>
                Nous mettons en œuvre des mesures raisonnables pour protéger vos données contre l’accès non autorisé, la
                perte, l’altération ou la divulgation. Aucun système n’est totalement sûr : si vous suspectez un problème,
                contactez-nous.
              </p>

              <h2>9. Vos droits</h2>
              <p>
                Selon la réglementation applicable, vous pouvez demander : <strong>accès</strong>, <strong>rectification</strong>,
                <strong>suppression</strong>, <strong>opposition</strong> ou <strong>limitation</strong> du traitement.
              </p>
              <p>
                Pour exercer vos droits, écrivez à <strong>contact@clinique-louis-pasteur-de-boko.com</strong> en précisant votre demande
                et les informations nécessaires pour vous identifier.
              </p>

              <h2>10. Données des mineurs</h2>
              <p>
                Le Site n’est pas destiné à collecter volontairement des données de mineurs sans l’autorisation d’un parent
                ou tuteur. Si vous pensez qu’un mineur nous a transmis des données, contactez-nous.
              </p>

              <h2>11. Modifications de cette politique</h2>
              <p>
                Nous pouvons mettre à jour cette politique. La date de “Dernière mise à jour” en haut de page indique la
                version en vigueur.
              </p>

              <h2>12. Contact</h2>
              <p>
                Email : <strong>contact@clinique-louis-pasteur-de-boko.com</strong> <br />
                Téléphone : <strong>(+237) 674 517 410 / 699 869 159 </strong>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}