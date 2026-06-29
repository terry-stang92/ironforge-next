import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { verifyToken } from '@/lib/auth'

export async function GET() {
  await connectDB()
  try {
    const products = await Product.find()
    return NextResponse.json(products)
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const user = verifyToken(req)
  if (!user) {
    return NextResponse.json({ message: 'No token provided' }, { status: 401 })
  }

  await connectDB()
  try {
    const body = await req.json()
    const product = new Product(body)
    const saved = await product.save()
    return NextResponse.json(saved, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 400 })
  }
}