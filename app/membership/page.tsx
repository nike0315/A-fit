"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Star } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Monthly",
    price: "1,999",
    period: "month",
    description: "Perfect for trying us out",
    features: [
      "Full gym access",
      "Group fitness classes",
      "Locker facility",
      "Free parking",
      "Basic fitness assessment",
    ],
    popular: false,
  },
  {
    name: "Quarterly",
    price: "4,999",
    period: "3 months",
    description: "Most popular choice",
    features: [
      "Full gym access",
      "Group fitness classes",
      "Locker facility",
      "Free parking",
      "Full fitness assessment",
      "1 Personal training session",
      "Nutrition guidance",
    ],
    popular: true,
  },
  {
    name: "Yearly",
    price: "15,999",
    period: "year",
    description: "Best value for committed members",
    features: [
      "Full gym access",
      "Group fitness classes",
      "Priority locker facility",
      "Free parking",
      "Monthly fitness assessments",
      "4 Personal training sessions",
      "Complete diet plan",
      "Guest passes (2/month)",
      "Exclusive workshops",
    ],
    popular: false,
  },
]

export default function MembershipPage() {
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
                Membership <span className="text-primary">Plans</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Choose the plan that fits your fitness goals and budget
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={plan.popular ? "md:-mt-8" : ""}
                >
                  <Card className={`relative h-full flex flex-col ${plan.popular ? "border-primary shadow-2xl" : ""}`}>
                    {plan.popular && (
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-heading flex items-center gap-2">
                        <Star className="w-4 h-4 fill-current" />
                        Most Popular
                      </div>
                    )}
                    <CardContent className="p-8 flex-1 space-y-6">
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-heading tracking-wider">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                        <div className="pt-4">
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-lg">₹</span>
                            <span className="text-5xl font-heading text-primary">{plan.price}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">per {plan.period}</p>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="p-8 pt-0">
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"} size="lg" asChild>
                        <Link href="/signup">Get Started</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-heading tracking-wider mb-4">
                Frequently <span className="text-primary">Asked</span>
              </h2>
              <p className="text-lg text-muted-foreground">Common questions about our memberships</p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "Can I freeze my membership?",
                  answer: "Yes, you can freeze your membership for up to 30 days per year with advance notice.",
                },
                {
                  question: "Is there a joining fee?",
                  answer: "No, we don't charge any joining or registration fees. Just pay for your chosen plan.",
                },
                {
                  question: "Can I upgrade my plan?",
                  answer: "You can upgrade anytime and we'll adjust the billing based on your remaining days.",
                },
                {
                  question: "Do you offer refunds?",
                  answer:
                    "We offer a 7-day money-back guarantee if you're not satisfied within the first week of joining.",
                },
              ].map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-heading text-lg mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </CardContent>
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
