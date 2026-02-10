"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Dumbbell, Heart, Zap, Trophy, User, CheckCircle } from "lucide-react"
import Link from "next/link"

const programs = [
  {
    icon: Dumbbell,
    title: "Weight Training",
    description: "Build muscle mass and strength with our comprehensive weight training program",
    image: "/weight-training-gym.jpg",
    duration: "3 months",
    price: 2999,
    features: ["Personal trainer", "Custom workout plan", "Nutrition guidance", "Progress tracking"],
  },
  {
    icon: Heart,
    title: "Cardio Training",
    description: "Improve cardiovascular health and endurance with high-intensity cardio workouts",
    image: "/cardio-training-treadmill.jpg",
    duration: "3 months",
    price: 2499,
    features: ["HIIT sessions", "Endurance training", "Fat burning workouts", "Heart rate monitoring"],
  },
  {
    icon: Zap,
    title: "CrossFit",
    description: "High-intensity functional fitness program for overall conditioning",
    image: "/crossfit-training.jpg",
    duration: "3 months",
    price: 3999,
    features: ["Group classes", "Olympic lifting", "Metabolic conditioning", "Mobility work"],
  },
  {
    icon: Trophy,
    title: "Strength Training",
    description: "Focused strength development using progressive overload techniques",
    image: "/powerlifting-strength-training.jpg",
    duration: "3 months",
    price: 3499,
    features: ["Powerlifting focus", "1-on-1 coaching", "Competition prep", "Strength assessment"],
  },
  {
    icon: User,
    title: "Personal Training",
    description: "One-on-one personalized training tailored to your specific goals",
    image: "/personal-trainer-session.jpg",
    duration: "3 months",
    price: 5999,
    features: ["Dedicated trainer", "Customized program", "Flexible scheduling", "Full gym access"],
  },
]

export default function ProgramsPage() {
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
                Our <span className="text-primary">Programs</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Choose the program that matches your fitness goals
              </p>
            </motion.div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {programs.map((program, index) => (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden h-full flex flex-col hover:border-primary transition-colors">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={program.image || "/placeholder.svg"}
                        alt={program.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-heading">
                        ₹{program.price.toLocaleString()}
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                          <program.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-heading tracking-wider">{program.title}</h3>
                          <p className="text-sm text-muted-foreground">{program.duration}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{program.description}</p>
                      <ul className="space-y-2">
                        {program.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button className="w-full" asChild>
                        <Link href="/signup">Join Program</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
