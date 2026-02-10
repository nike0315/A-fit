import mongoose, { Schema, models } from "mongoose"

export interface IProgram {
  title: string
  description: string
  image: string
  price: number
  duration: string
  features: string[]
  createdAt: Date
}

const ProgramSchema = new Schema<IProgram>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    features: [String],
  },
  {
    timestamps: true,
  },
)

const Program = models.Program || mongoose.model<IProgram>("Program", ProgramSchema)

export default Program
