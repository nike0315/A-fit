"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { Award, Clock, Users } from "lucide-react"

const trainers = [
  {
    name: "Vikram Singh",
    specialization: "Strength Training",
    experience: "8 years",
    certification: "Certified Personal Trainer",
    image: "/male-fitness-trainer.png",
    bio: "Vikram specializes in strength training and powerlifting. With 8 years of experience, he has helped hundreds of clients achieve their strength goals and compete in regional competitions.",
    achievements: ["National Powerlifting Champion 2021", "Coached 50+ competitive athletes", "NSCA Certified"],
  },
  {
    name: "Priya Patel",
    specialization: "CrossFit & Functional Training",
    experience: "6 years",
    certification: "CrossFit Level 2 Trainer",
    image: "/female-fitness-trainer.png",
    bio: "Priya is a CrossFit enthusiast who brings energy and motivation to every session. Her functional training approach helps clients build real-world strength and conditioning.",
    achievements: ["CrossFit Level 2 Certified", "Former state-level athlete", "Nutrition Coach"],
  },
  {
    name: "Arjun Sharma",
    specialization: "Bodybuilding & Nutrition",
    experience: "10 years",
    certification: "Certified Bodybuilding Coach",
    image: "/bodybuilder-trainer.jpg",
    bio: "Arjun is a competitive bodybuilder and nutrition expert. He specializes in body composition transformations and contest preparation.",
    achievements: ["Mr. Madhya Pradesh 2019", "Transformed 200+ physiques", "Sports Nutritionist"],
  },
  {
    name: "Neha Verma",
    specialization: "HIIT & Weight Loss",
    experience: "5 years",
    certification: "Certified HIIT Instructor",
    image: "/female-hiit-trainer.jpg",
    bio: "Neha specializes in high-intensity interval training and weight loss programs. Her dynamic classes are known for delivering fast results.",
    achievements: ["Helped clients lose 2000+ kg combined", "HIIT Specialist", "Zumba Instructor"],
  },
  {
    name: "Rahul Desai",
    specialization: "Athletic Performance",
    experience: "7 years",
    certification: "Certified Sports Performance Coach",
    image: "/sports-performance-coach.jpg",
    bio: "Rahul works with athletes to improve their performance through scientifically-backed training methods and injury prevention strategies.",
    achievements: ["Worked with 30+ pro athletes", "Sports Science Degree", "Olympic Weightlifting Coach"],
  },
  {
    name: "Anjali Mehta",
    specialization: "Yoga & Flexibility",
    experience: "9 years",
    certification: "Certified Yoga Instructor",
    image: "/diverse-yoga-instructor.png",
    bio: "Anjali brings balance to our training programs with her expertise in yoga and flexibility training. She helps members improve mobility and prevent injuries.",
    achievements: ["500-hour Yoga Certification", "Mindfulness Coach", "Injury Rehabilitation Specialist"],
  },
]

function TrainerCard({ trainer, index }: { trainer: (typeof trainers)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="overflow-hidden h-full hover:border-primary transition-all hover:shadow-lg group">
        <div className="relative overflow-hidden">
          <img
            src={trainer.image || "/placeholder.svg"}
            alt={trainer.name}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-heading tracking-wider text-foreground">{trainer.name}</h3>
            <p className="text-sm text-primary">{trainer.specialization}</p>
          </div>
        </div>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-primary" />
              <span>{trainer.experience}</span>
            </div>
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4 text-primary" />
              <span>{trainer.certification}</span>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full">View Profile</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-heading tracking-wider">{trainer.name}</DialogTitle>
                <DialogDescription className="text-primary">{trainer.specialization}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <img
                  src={trainer.image || "/placeholder.svg"}
                  alt={trainer.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="space-y-4">
                  <div>
                    <h4 className="font-heading text-lg mb-2">About</h4>
                    <p className="text-muted-foreground">{trainer.bio}</p>
                  </div>
                  <div>
                    <h4 className="font-heading text-lg mb-2">Key Achievements</h4>
                    <ul className="space-y-2">
                      {trainer.achievements.map((achievement) => (
                        <li key={achievement} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Award className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{trainer.experience} experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">Available for training</span>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function TrainersPage() {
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
                Our <span className="text-primary">Trainers</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Meet the expert team guiding your fitness journey
              </p>
            </motion.div>
          </div>
        </section>

        {/* Trainers Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trainers.map((trainer, index) => (
                <TrainerCard key={trainer.name} trainer={trainer} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
