import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Contact from "@/models/Contact"

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Please provide all required fields" }, { status: 400 })
    }

    await connectDB()

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    })

    return NextResponse.json(
      {
        message: "Message sent successfully",
        contact: {
          id: contact._id,
        },
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const contacts = await Contact.find().sort({ createdAt: -1 })
    return NextResponse.json({ contacts }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 })
  }
}
