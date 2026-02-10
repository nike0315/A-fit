"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/animated-counter"
import { motion } from "framer-motion"
import { Dumbbell, Target, Users, Trophy, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

const testimonials = [
  {
    name: "Raj Patel",
    role: "Fitness Enthusiast",
    content: "HOS transformed my life! Lost 25kg in 6 months with their amazing trainers and programs.",
    image: "/man-fitness.jpg",
  },
  {
    name: "Priya Sharma",
    role: "Athlete",
    content: "Best gym in Ratlam! The equipment is top-notch and the community is incredibly supportive.",
    image: "/woman-athlete.jpg",
  },
  {
    name: "Arjun Singh",
    role: "Bodybuilder",
    content: "Professional trainers who actually care about your goals. Gained 15kg of muscle here!",
    image: "/muscular-bodybuilder.png",
  },
]

const features = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    description: "State-of-the-art gym equipment from leading brands",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    description: "Certified trainers with years of experience",
  },
  {
    icon: Target,
    title: "Custom Programs",
    description: "Personalized workout plans for your goals",
  },
  {
    icon: Trophy,
    title: "Results Driven",
    description: "Proven track record of member transformations",
  },
]

const pricingPlans = [
  {
    name: "Monthly",
    price: "1,999",
    features: ["Full gym access", "Group classes", "Locker facility"],
  },
  {
    name: "Quarterly",
    price: "4,999",
    features: ["Full gym access", "Group classes", "Locker facility", "1 PT session"],
    popular: true,
  },
  {
    name: "Yearly",
    price: "15,999",
    features: ["Full gym access", "Group classes", "Locker facility", "4 PT sessions", "Diet plan"],
  },
]

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'url("/gym-equipment-weights.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading tracking-wider text-balance">
                  <span className="text-foreground">BUILD</span> <span className="text-primary">STRENGTH</span>
                </h1>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading tracking-wider mt-2">
                  <span className="text-foreground">BUILD</span> <span className="text-primary">CONFIDENCE</span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                {"Transform your body and mind at Ratlam's premier fitness destination. Join House Of Strength today."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Button size="lg" asChild className="text-lg px-8 py-6">
                  <Link href="/signup">
                    Join Now <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent">
                  <Link href="/contact">Book Trial</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <AnimatedCounter end={500} suffix="+" />
                <p className="text-lg text-muted-foreground mt-2">Active Members</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <AnimatedCounter end={15} suffix="+" />
                <p className="text-lg text-muted-foreground mt-2">Expert Trainers</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <AnimatedCounter end={5} suffix="+" />
                <p className="text-lg text-muted-foreground mt-2">Years Of Excellence</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Why Choose <span className="text-primary">HOS</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience the difference at House Of Strength
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:border-primary transition-colors">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                        <feature.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-heading tracking-wider">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Success <span className="text-primary">Stories</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Hear from our amazing members</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6 space-y-4">
                      <p className="text-sm text-muted-foreground italic">{`"${testimonial.content}"`}</p>
                      <div className="flex items-center gap-4">
                        <img
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Teaser Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Membership <span className="text-primary">Plans</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Choose the plan that fits your goals</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`relative h-full ${plan.popular ? "border-primary" : ""}`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                        Popular
                      </div>
                    )}
                    <CardContent className="p-8 space-y-6">
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-heading tracking-wider">{plan.name}</h3>
                        <div className="space-y-1">
                          <span className="text-4xl font-heading text-primary">₹{plan.price}</span>
                          <p className="text-sm text-muted-foreground">per {plan.name.toLowerCase()}</p>
                        </div>
                      </div>
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                        <Link href="/membership">View Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider">
                Ready to Transform <span className="text-primary">Your Life?</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join House Of Strength today and start your fitness journey with us
              </p>
              <Button size="lg" asChild className="text-lg px-8 py-6">
                <Link href="/signup">
                  Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
