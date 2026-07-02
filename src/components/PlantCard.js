import Image from 'next/image'
import { ShoppingCart, Heart } from 'lucide-react'
import StarRating from '@/components/ui/StarRating'

export default function PlantCard({ plant, variant = 'default' }) {
  if (variant === 'trending') {
    return (
      <div className="plant-card group flex flex-col h-full shadow-sm">
        <div className="relative overflow-hidden bg-cream aspect-[4/5]">
          <Image
            src={plant.image}
            alt={plant.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {plant.badge && (
            <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
              {plant.badge}
            </span>
          )}
          <button
            className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:text-red-500"
            aria-label="Add to wishlist"
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <span className="text-xs text-text-muted font-medium uppercase tracking-wide mb-1">
            {plant.category}
          </span>
          <h3 className="font-semibold text-text-dark text-lg mb-1 group-hover:text-primary transition-colors">
            {plant.name}
          </h3>
          <p className="text-text-muted text-sm mb-3 flex-1 line-clamp-2">{plant.description}</p>

          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={plant.rating} />
            <span className="text-xs text-text-muted">({plant.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-primary-dark text-xl">${plant.price}</span>
              {plant.originalPrice && (
                <span className="text-text-muted text-sm line-through ml-2">${plant.originalPrice}</span>
              )}
            </div>
            <button
              className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors active:scale-95"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="plant-card group flex flex-col shadow-sm border border-gray-100">
      <div className="relative overflow-hidden bg-cream aspect-square">
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-300" />
        <button
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-primary text-white text-sm font-medium px-5 py-2 rounded-full flex items-center gap-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap"
          aria-label="Add to cart"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>

      <div className="p-4">
        <span className="text-xs text-text-muted font-medium">{plant.category}</span>
        <h3 className="font-semibold text-text-dark mt-0.5 group-hover:text-primary transition-colors">
          {plant.name}
        </h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-primary-dark">${plant.price}</span>
          <StarRating rating={plant.rating} />
        </div>
      </div>
    </div>
  )
}
