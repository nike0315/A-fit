"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { motion } from "framer-motion"
import { User, Calendar, CreditCard, LogOut, CheckCircle, XCircle, Clock } from "lucide-react"
import { toast } from "sonner"
import { format } from "date-fns"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/user/me")
        if (response.ok) {
          const data = await response.json()
          setUser(data.user)
        } else {
          router.push("/login")
        }
      } catch (error) {
        toast.error("Failed to load user data")
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [router])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      toast.success("Logged out successfully")
      router.push("/")
    } catch (error) {
      toast.error("Failed to logout")
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-20">
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto space-y-8">
                <Skeleton className="h-12 w-64" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Skeleton className="h-48" />
                  <Skeleton className="h-48" />
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  const getMembershipStatusIcon = () => {
    if (user?.membershipStatus === "active") {
      return <CheckCircle className="w-6 h-6 text-green-500" />
    } else if (user?.membershipStatus === "expired") {
      return <XCircle className="w-6 h-6 text-red-500" />
    } else {
      return <Clock className="w-6 h-6 text-yellow-500" />
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-4xl font-heading tracking-wider">
                      Welcome, <span className="text-primary">{user?.name}</span>
                    </h1>
                    <p className="text-muted-foreground mt-2">Manage your membership and track your progress</p>
                  </div>
                  <Button variant="destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 w-4 h-4" />
                    Logout
                  </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">Profile</CardTitle>
                      <User className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Name</p>
                          <p className="text-lg font-semibold">{user?.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="text-sm">{user?.email}</p>
                        </div>
                        {user?.phone && (
                          <div>
                            <p className="text-xs text-muted-foreground">Phone</p>
                            <p className="text-sm">{user?.phone}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">Membership Status</CardTitle>
                      {getMembershipStatusIcon()}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <p className="text-lg font-semibold capitalize">{user?.membershipStatus || "Inactive"}</p>
                        </div>
                        {user?.membershipPlan && (
                          <div>
                            <p className="text-xs text-muted-foreground">Plan</p>
                            <p className="text-sm">{user?.membershipPlan}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">Membership Period</CardTitle>
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {user?.membershipStartDate && (
                          <div>
                            <p className="text-xs text-muted-foreground">Start Date</p>
                            <p className="text-sm">{format(new Date(user.membershipStartDate), "dd MMM yyyy")}</p>
                          </div>
                        )}
                        {user?.membershipEndDate && (
                          <div>
                            <p className="text-xs text-muted-foreground">End Date</p>
                            <p className="text-sm">{format(new Date(user.membershipEndDate), "dd MMM yyyy")}</p>
                          </div>
                        )}
                        {!user?.membershipStartDate && (
                          <p className="text-sm text-muted-foreground">No active membership</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-primary" />
                        Membership Plans
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        {user?.membershipStatus === "active"
                          ? "Renew or upgrade your current membership plan"
                          : "Choose a membership plan to get started"}
                      </p>
                      <Button className="w-full" asChild>
                        <a href="/membership">View Plans</a>
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" />
                        Update Profile
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">Update your personal information and preferences</p>
                      <Button variant="outline" className="w-full bg-transparent" disabled>
                        Coming Soon
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Notification */}
                {user?.membershipStatus === "inactive" && (
                  <Card className="border-primary/50 bg-primary/5">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <Clock className="w-6 h-6 text-primary" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-heading text-lg">No Active Membership</h3>
                          <p className="text-sm text-muted-foreground">
                            You currently don't have an active membership. Choose a plan to start your fitness journey
                            at House Of Strength!
                          </p>
                          <Button asChild>
                            <a href="/membership">Choose a Plan</a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
