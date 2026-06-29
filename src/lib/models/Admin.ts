import mongoose, { Schema, model, models } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IAdmin {
  email: string
  password: string
}

const adminSchema = new Schema<IAdmin>({
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }
})

adminSchema.pre('save', async function() {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 10)
})

export default models.Admin || model<IAdmin>('Admin', adminSchema)
