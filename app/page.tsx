'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import SearchBar from '@/components/SearchBar'
import CategoryFilter from '@/components/CategoryFilter'
import ProductCard from '@/components/ProductCard'
import Footer from '@/components/Footer'

interface Product {
  _id: string
  name: string
  price: number
  category: string
  description?: string
  stock?: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  const filtered = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />

      <main id="products" className="max-w-6xl mx-auto px-6 py-12">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

        {loading ? (
          <p className="text-zinc-400 text-center">Loading products...</p>
        ) : filtered.length === 0 ? (
          <p className="text-zinc-400 text-center">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}