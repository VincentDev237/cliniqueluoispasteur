export default function JsonLd() {
  const clinicSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: 'Clinique Louis Pasteur',
    description: 'Clinique médicale complète offrant ophtalmologie, dentisterie, laboratoire, échographie et autres services',
    url: 'https://www.clinique-louis-pasteur-de-boko.com/',
    telephone: '+[votre_numéro]',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '[Votre adresse]',
      addressLocality: 'Boko',
      addressCountry: 'GA',
    },
    image: 'https://www.clinique-louis-pasteur-de-boko.com/og-image.png',
    sameAs: [
      'https://www.facebook.com/[votreprofil]',
      'https://www.twitter.com/[votreprofil]',
    ],
    medicalSpecialty: [
      'Ophthalmology',
      'Dentistry',
      'Laboratory',
      'Radiology',
      'Physiotherapy',
      'Obstetrics',
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
    areaServed: 'GA',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
    />
  )
}
