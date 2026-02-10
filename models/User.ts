import mongoose, { Schema, models } from "mongoose"

export interface IUser {
  name: string
  email: string
  password: string
  role: "user" | "admin"
  phone?: string
  membershipStatus: "inactive" | "active" | "expired"
  membershipPlan?: string
  membershipStartDate?: Date
  membershipEndDate?: Date
  createdAt: Date
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    phone: String,
    membershipStatus: {
      type: String,
      enum: ["inactive", "active", "expired"],
      default: "inactive",
    },
    membershipPlan: String,
    membershipStartDate: Date,
    membershipEndDate: Date,
  },
  {
    timestamps: true,
  },
)

const User = models.User || mongoose.model<IUser>("User", UserSchema)

export default User
