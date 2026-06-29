import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { verifyToken } from '@/lib/auth'

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = verifyToken(req)
  if (!user) {
    return NextResponse.json({ message: 'No token provided' }, { status: 401 })
  }

  const { id } = await params
  await connectDB()
  try {
    const body = await req.json()
    const updated = await Product.findByIdAndUpdate(id, body, { new: true })
    return NextResponse.json(updated)
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 400 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = verifyToken(req)
  if (!user) {
    return NextResponse.json({ message: 'No token provided' }, { status: 401 })
  }

  const { id } = await params
  await connectDB()
  try {
    await Product.findByIdAndDelete(id)
    return NextResponse.json({ message: 'Product deleted' })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}