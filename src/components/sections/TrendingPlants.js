import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'

const trendingPlants = [
  {
    id: 1,
    name: 'For Your Desks Decorations',
    review: 'I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!',
    price: 'Rs. 599/-',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
    bg: 'from-green-900/60 to-card-bg',
  },
  {
    id: 2,
    name: 'For Your Desks Decorations',
    review: 'The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.',
    price: 'Rs. 399/-',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&h=400&fit=crop',
    bg: 'from-teal-900/40 to-card-bg',
  },
]

export default function TrendingPlants() {
  return (
    <section className="bg-bg py-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {trendingPlants.map((plant) => (
          <div
            key={plant.id}
            className={`bg-gradient-to-br ${plant.bg} rounded-2xl overflow-hidden border border-border-dark relative min-h-[220px] flex`}
          >
            <div className="w-1/2 relative">
              <Image
                src={plant.image}
                alt={plant.name}
                fill
                className="object-cover opacity-80"
              />
            </div>
            <div className="w-1/2 p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{plant.name}</h3>
                <p className="text-text-muted text-xs leading-relaxed mb-3">{plant.review}</p>
                <p className="text-white font-bold text-base">{plant.price}</p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button className="border border-white/30 text-white text-xs px-4 py-1.5 rounded-lg hover:bg-white/10 transition-all">
                  Explore
                </button>
                <button className="w-7 h-7 border border-white/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all" aria-label="Add to cart">
                  <ShoppingBag className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
