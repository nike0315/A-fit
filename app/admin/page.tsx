"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Users, MessageSquare, LogOut, CheckCircle } from "lucide-react"
import { toast } from "sonner"
import { format } from "date-fns"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [contacts, setContacts] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if user is admin
        const userResponse = await fetch("/api/user/me")
        if (!userResponse.ok) {
          router.push("/login")
          return
        }

        const userData = await userResponse.json()
        if (userData.user.role !== "admin") {
          router.push("/dashboard")
          return
        }

        // Fetch all data
        const [statsRes, usersRes, contactsRes] = await Promise.all([
          fetch("/api/admin/stats"),
          fetch("/api/admin/users"),
          fetch("/api/contact"),
        ])

        if (statsRes.ok) {
          const statsData = await statsRes.json()
          setStats(statsData)
        }

        if (usersRes.ok) {
          const usersData = await usersRes.json()
          setUsers(usersData.users)
        }

        if (contactsRes.ok) {
          const contactsData = await contactsRes.json()
          setContacts(contactsData.contacts)
        }
      } catch (error) {
        toast.error("Failed to load admin data")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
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
              <div className="max-w-7xl mx-auto space-y-8">
                <Skeleton className="h-12 w-64" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Skeleton className="h-32" />
                  <Skeleton className="h-32" />
                  <Skeleton className="h-32" />
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-4xl font-heading tracking-wider">
                      Admin <span className="text-primary">Dashboard</span>
                    </h1>
                    <p className="text-muted-foreground mt-2">Manage your gym operations</p>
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
                      <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                      <Users className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-heading text-primary">{stats?.totalUsers || 0}</div>
                      <p className="text-xs text-muted-foreground mt-2">Registered users</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">Active Memberships</CardTitle>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-heading text-primary">{stats?.activeMembers || 0}</div>
                      <p className="text-xs text-muted-foreground mt-2">Currently active</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">Contact Messages</CardTitle>
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-heading text-primary">{contacts.length || 0}</div>
                      <p className="text-xs text-muted-foreground mt-2">Total inquiries</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="users" className="space-y-6">
                  <TabsList>
                    <TabsTrigger value="users">Users</TabsTrigger>
                    <TabsTrigger value="contacts">Contact Messages</TabsTrigger>
                  </TabsList>

                  <TabsContent value="users" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          User Management
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {users.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No users found</p>
                          ) : (
                            <div className="space-y-3">
                              {users.map((user) => (
                                <div
                                  key={user._id}
                                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary transition-colors"
                                >
                                  <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                      <h3 className="font-semibold">{user.name}</h3>
                                      {user.role === "admin" && (
                                        <Badge variant="destructive" className="text-xs">
                                          Admin
                                        </Badge>
                                      )}
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                                      <span>{user.email}</span>
                                      {user.phone && (
                                        <>
                                          <span className="hidden sm:inline">•</span>
                                          <span>{user.phone}</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <div className="text-right">
                                      <Badge
                                        variant={
                                          user.membershipStatus === "active"
                                            ? "default"
                                            : user.membershipStatus === "expired"
                                              ? "destructive"
                                              : "secondary"
                                        }
                                      >
                                        {user.membershipStatus}
                                      </Badge>
                                      {user.membershipPlan && (
                                        <p className="text-xs text-muted-foreground mt-1">{user.membershipPlan}</p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="contacts" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <MessageSquare className="w-5 h-5 text-primary" />
                          Contact Form Submissions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {contacts.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No messages yet</p>
                          ) : (
                            <div className="space-y-4">
                              {contacts.map((contact) => (
                                <div
                                  key={contact._id}
                                  className="p-4 border border-border rounded-lg hover:border-primary transition-colors"
                                >
                                  <div className="flex items-start justify-between mb-3">
                                    <div>
                                      <h3 className="font-semibold">{contact.name}</h3>
                                      <p className="text-sm text-muted-foreground">{contact.email}</p>
                                      {contact.phone && (
                                        <p className="text-sm text-muted-foreground">{contact.phone}</p>
                                      )}
                                    </div>
                                    <div className="text-right">
                                      <Badge variant={contact.status === "new" ? "default" : "secondary"}>
                                        {contact.status}
                                      </Badge>
                                      <p className="text-xs text-muted-foreground mt-1">
                                        {format(new Date(contact.createdAt), "dd MMM yyyy")}
                                      </p>
                                    </div>
                                  </div>
                                  <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded">
                                    {contact.message}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
