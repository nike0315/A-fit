import mongoose, { Schema, models } from "mongoose"

export interface IContact {
  name: string
  email: string
  phone?: string
  message: string
  status: "new" | "read" | "replied"
  createdAt: Date
}

const ContactSchema = new Schema<IContact>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: String,
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["new", "read", "replied"],
      default: "new",
    },
  },
  {
    timestamps: true,
  },
)

const Contact = models.Contact || mongoose.model<IContact>("Contact", ContactSchema)

export default Contact
