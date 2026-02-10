"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Target, Heart, Users, Award, MapPin, Clock } from "lucide-react"

const timeline = [
  { year: "2019", title: "Foundation", description: "House Of Strength opened its doors in Ratlam" },
  { year: "2020", title: "Expansion", description: "Added state-of-the-art equipment and expanded facility" },
  { year: "2021", title: "Community", description: "Reached 200+ active members" },
  { year: "2022", title: "Excellence", description: "Won Best Gym in Ratlam award" },
  { year: "2024", title: "Today", description: "500+ members and still growing strong" },
]

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To empower individuals to achieve their fitness goals through expert guidance, premium facilities, and unwavering support.",
  },
  {
    icon: Heart,
    title: "Vision",
    description: "To be the leading fitness destination in Madhya Pradesh, transforming lives one workout at a time.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Building a supportive community where everyone feels welcome, motivated, and inspired to push their limits.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Maintaining the highest standards in equipment, training, and member experience through continuous improvement.",
  },
]

export default function AboutPage() {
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
                About <span className="text-primary">H O S</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                The story of Ratlam's premier fitness destination
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-4xl md:text-5xl font-heading tracking-wider">
                  Our <span className="text-primary">Story</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2019, House Of Strength began with a simple vision: to create a space where people could
                  push their limits, transform their bodies, and build unshakeable confidence. What started as a small
                  gym has grown into Ratlam's most trusted fitness community.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Located in the heart of Gayatri Mall, our 10,000 sq ft facility features cutting-edge equipment,
                  expert trainers, and an atmosphere that inspires greatness. We believe fitness is not just about
                  physical transformation—it's about building mental resilience and fostering lasting relationships.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we proudly serve 500+ members from all walks of life, from beginners taking their first steps
                  to competitive athletes preparing for championships. At HOS, every rep counts, every goal matters, and
                  every member is part of our family.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img src="/modern-gym-interior-with-weights.jpg" alt="HOS Gym" className="rounded-lg shadow-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Our <span className="text-primary">Values</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">What drives us every day</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:border-primary transition-colors">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                        <value.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-heading tracking-wider">{value.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Our <span className="text-primary">Journey</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Five years of growth, dedication, and excellence
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 pb-12 border-l-2 border-border last:pb-0"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary border-4 border-background" />
                  <div className="space-y-2">
                    <span className="text-2xl font-heading text-primary">{item.year}</span>
                    <h3 className="text-xl font-heading tracking-wider">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Visit <span className="text-primary">Us</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Find us at the heart of Ratlam</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <Card>
                  <CardContent className="p-8 space-y-6">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-lg mb-2">Address</h3>
                        <p className="text-muted-foreground">
                          Gayatri Mall, 4th Floor
                          <br />
                          Ratlam, Madhya Pradesh
                          <br />
                          India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardContent className="p-8 space-y-6">
                    <div className="flex items-start gap-4">
                      <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-heading text-lg mb-2">Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Saturday: 5:00 AM - 11:00 PM
                          <br />
                          Sunday: 6:00 AM - 9:00 PM
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
