"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "/gym-weight-training-area.jpg",
    alt: "Weight Training Area",
    category: "Facility",
  },
  {
    src: "/gym-cardio-machines.jpg",
    alt: "Cardio Zone",
    category: "Facility",
  },
  {
    src: "/crossfit-training-box.jpg",
    alt: "CrossFit Area",
    category: "Facility",
  },
  {
    src: "/personal-training.png",
    alt: "Personal Training",
    category: "Training",
  },
  {
    src: "/group-fitness-class.png",
    alt: "Group Classes",
    category: "Training",
  },
  {
    src: "/gym-member-workout.jpg",
    alt: "Member Success",
    category: "Members",
  },
  {
    src: "/gym-reception-area.jpg",
    alt: "Reception Area",
    category: "Facility",
  },
  {
    src: "/gym-locker-room.jpg",
    alt: "Locker Rooms",
    category: "Facility",
  },
  {
    src: "/gym-stretching-area.jpg",
    alt: "Flexibility Zone",
    category: "Facility",
  },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center space-y-6"
            >
              <h1 className="text-5xl md:text-7xl font-heading tracking-wider">
                Our <span className="text-primary">Gallery</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">Experience the HOS facility and community</p>
            </motion.div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[4/3]"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-sm text-primary font-semibold">{image.category}</p>
                      <p className="text-lg font-heading">{image.alt}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-background/95">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 text-foreground hover:text-primary"
          >
            <X className="w-6 h-6" />
          </button>
          {selectedImage && (
            <div className="p-4">
              <img
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-lg"
              />
              <div className="mt-4">
                <p className="text-sm text-primary font-semibold">{selectedImage.category}</p>
                <p className="text-xl font-heading">{selectedImage.alt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </>
  )
}
