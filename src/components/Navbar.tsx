export default function Navbar() {
  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-yellow-400 text-2xl font-black uppercase">
          IronForge
        </h1>
        <div className="flex gap-6 text-zinc-300 font-medium">
          <a href="#products" className="hover:text-yellow-400 transition">Products</a>
          <a href="#about" className="hover:text-yellow-400 transition">About</a>
        </div>
      </div>
    </nav>
  )
}