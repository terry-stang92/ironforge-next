import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/mongodb'
import Admin from '@/lib/models/Admin'

export async function POST(req: NextRequest) {
  await connectDB()
  try {
    const { email, password } = await req.json()

    const admin = await Admin.findOne({ email })
    if (!admin) {
      return NextResponse.json({ message: 'Admin not found' }, { status: 400 })
    }

    const isMatch = await bcrypt.compare(password, admin.password)
    if (!isMatch) {
      return NextResponse.json({ message: 'Wrong password' }, { status: 400 })
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    )

    return NextResponse.json({ token })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
