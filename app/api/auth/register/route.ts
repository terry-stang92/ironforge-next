import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Admin from '@/lib/models/Admin'

export async function POST(req: NextRequest) {
  await connectDB()
  try {
    const { email, password } = await req.json()
    const admin = new Admin({ email, password })
    await admin.save()
    return NextResponse.json({ message: 'Admin created' }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 400 })
  }
}