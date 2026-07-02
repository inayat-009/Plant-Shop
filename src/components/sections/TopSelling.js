import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'

const plants = [
  {
    id: 1,
    name: 'Aglaonema plant',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen plant known for its attractive foliage and ease of care.',
    price: 'Rs. 300/-',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Plantain Lilies',
    desc: 'Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes.',
    price: 'Rs. 380/-',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Cactus',
    desc: 'It is known for their ability to thrive in arid environments.',
    price: 'Rs. 259/-',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=300&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Swiss cheese Plant',
    desc: 'It is a popular tropical houseplant known for its distinctive, perforated leaves.',
    price: 'Rs. 400/-',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=300&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Sansevieria plant',
    desc: 'It is a popular indoor plant admired for its striking appearance and low-maintenance nature.',
    price: 'Rs. 450/-',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e8de5?w=300&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'Agave plant',
    desc: 'The Agave plant is a genius of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.',
    price: 'Rs. 359/-',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=300&h=300&fit=crop',
  },
]

export default function TopSelling() {
  return (
    <section className="bg-bg py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-xl font-semibold text-center mb-8 border border-white/20 inline-flex px-5 py-1.5 rounded-full mx-auto block w-fit">
          Our Top Selling Plants
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {plants.map((plant) => (
            <div
              key={plant.id}
              className="bg-card-bg rounded-2xl overflow-hidden border border-border-dark group hover:border-green-800 transition-all duration-300"
            >
              <div className="relative h-48 bg-card-dark">
                <Image
                  src={plant.image}
                  alt={plant.name}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-2">{plant.name}</h3>
                <p className="text-text-muted text-xs leading-relaxed mb-3 line-clamp-3">{plant.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-sm">{plant.price}</span>
                  <button
                    className="w-8 h-8 border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all"
                    aria-label="Add to cart"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-text-muted" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
