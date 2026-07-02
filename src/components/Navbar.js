'use client'

import { useState } from 'react'
import { Search, ShoppingBag, Menu, X, ChevronDown, Leaf } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-border-dark">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-green-400" />
          <span className="text-white font-semibold text-lg tracking-wide">FloraVision.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          <li><a href="#" className="text-white text-sm hover:text-green-400 transition-colors">Home</a></li>
          <li>
            <a href="#" className="text-text-muted text-sm hover:text-white transition-colors flex items-center gap-1">
              Plants Type <ChevronDown className="w-3 h-3" />
            </a>
          </li>
          <li><a href="#" className="text-text-muted text-sm hover:text-white transition-colors">More</a></li>
          <li><a href="#" className="text-text-muted text-sm hover:text-white transition-colors">Contact</a></li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-text-muted hover:text-white transition-colors" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-text-muted hover:text-white transition-colors" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className="text-text-muted hover:text-white transition-colors" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-card-bg border-t border-border-dark px-6 py-5">
          <ul className="flex flex-col gap-4">
            {['Home', 'Plants Type', 'More', 'Contact'].map(link => (
              <li key={link}>
                <a href="#" className="text-white text-sm" onClick={() => setMenuOpen(false)}>{link}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
