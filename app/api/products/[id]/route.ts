import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { verifyToken } from '@/lib/auth'

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = verifyToken(req)
  if (!user) {
    return NextResponse.json({ message: 'No token provided' }, { status: 401 })
  }

  await connectDB()
  try {
    const body = await req.json()
    const updated = await Product.findByIdAndUpdate(params.id, body, { new: true })
    return NextResponse.json(updated)
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 400 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = verifyToken(req)
  if (!user) {
    return NextResponse.json({ message: 'No token provided' }, { status: 401 })
  }

  await connectDB()
  try {
    await Product.findByIdAndDelete(params.id)
    return NextResponse.json({ message: 'Product deleted' })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}