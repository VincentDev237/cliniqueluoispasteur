import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg mb-4">La Clinique Louis Pasteur de Boko</h3>
            <p className="text-sm text-blue-100">
              Votre partenaire de confiance pour tous vos besoins médicaux et de santé.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-200 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-blue-200 transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-200 transition-colors">
                  Nos Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contactez-nous</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <span>(+237) 674 517 410 / 699 869 159 </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <span>contact@clinique-louis-pasteur-de-boko.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold mb-4">Heures d&apos;ouverture</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Clock size={18} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Lun - Ven: 8h00 - 19h00</p>
                  <p>Sam: 9h00 - 13h00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-400 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 La Clinique Louis Pasteur de Boko. Tous droits réservés.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/mention-legale" className="hover:text-blue-200 transition-colors">
              Mentions Légales
            </Link>
            <Link href="/politique-de-confidentialite" className="hover:text-blue-200 transition-colors">
              Politique de Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
