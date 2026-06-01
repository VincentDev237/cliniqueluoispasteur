'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

interface GalleryProps {
  images?: string[]
}

export function Gallery({ images = [] }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Utiliser les images LP1 à LP13 si aucune n'est fournie
  const galleryImages = images.length > 0 ? images : Array.from({ length: 13 }, (_, i) => `/LP${i + 1}.${i === 12 ? 'jpg' : 'png'}`)

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Nos Installations
        </h2>
        <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
          Découvrez nos locaux modernes, nos équipements de pointe et notre environnement professionnel.
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg cursor-pointer group h-64"
              onClick={() => setSelectedImage(image)}
            >
              <Image
                src={image}
                alt={`Clinique Louis Pasteur - Image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-medium">Cliquez pour agrandir</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Image agrandie"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 -right-10 text-white hover:text-gray-300 transition-colors"
              >
                <X size={32} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
