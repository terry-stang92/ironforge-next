import mongoose, { Schema, model, models } from 'mongoose'

export interface IProduct {
  name: string
  price: number
  category: 'pre-workout' | 'protein' | 'recovery' | 'vitamins'
  description?: string
  image?: string
  stock?: number
  featured?: boolean
}

const productSchema = new Schema<IProduct>({
  name:        { type: String, required: true, trim: true },
  price:       { type: Number, required: true, min: 0 },
  category: {
    type: String,
    enum: ['pre-workout', 'protein', 'recovery', 'vitamins'],
    required: true
  },
  description: { type: String, default: '' },
  image:       { type: String, default: '' },
  stock:       { type: Number, default: 0, min: 0 },
  featured:    { type: Boolean, default: false }
}, { timestamps: true })

export default models.Product || model<IProduct>('Product', productSchema)