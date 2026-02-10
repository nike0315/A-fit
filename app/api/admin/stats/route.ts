import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import { getUser } from "@/lib/get-user"

export async function GET() {
  try {
    const decoded = await getUser()

    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const totalUsers = await User.countDocuments()
    const activeMembers = await User.countDocuments({ membershipStatus: "active" })
    const inactiveMembers = await User.countDocuments({ membershipStatus: "inactive" })
    const expiredMembers = await User.countDocuments({ membershipStatus: "expired" })

    return NextResponse.json(
      {
        totalUsers,
        activeMembers,
        inactiveMembers,
        expiredMembers,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Stats error:", error)
    return NextResponse.json({ error: "Failed to get stats" }, { status: 500 })
  }
}
