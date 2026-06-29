interface Product {
  _id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
  stock?: number
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const outOfStock = (product.stock ?? 0) === 0

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 hover:border-yellow-400 transition-all duration-300 overflow-hidden group">
      <div className="relative h-44 bg-zinc-800">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-zinc-600 text-sm">No Image</span>
          </div>
        )}

        <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-black px-2 py-1 rounded-full uppercase">
          {product.category}
        </span>

        {outOfStock && (
          <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-black px-2 py-1 rounded-full uppercase">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-black text-lg uppercase group-hover:text-yellow-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-zinc-400 text-sm mb-3 min-h-[40px]">
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-yellow-400 font-black text-2xl">
            ${product.price}
          </span>
          <button
            disabled={outOfStock}
            className="bg-yellow-400 text-black font-bold text-sm px-4 py-2 rounded-lg hover:bg-yellow-300 transition disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}