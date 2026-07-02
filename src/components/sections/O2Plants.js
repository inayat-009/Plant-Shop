'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'

const slides = [
  {
    id: 1,
    title: 'We Have Small And Best O2 Plants Collection\'s',
    desc1: 'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    desc2: 'Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e8de5?w=400&h=450&fit=crop',
  },
  {
    id: 2,
    title: 'Air Purifying Plants For A Healthier Home',
    desc1: 'These plants are scientifically proven to improve indoor air quality, removing harmful toxins and producing clean, fresh oxygen.',
    desc2: 'Perfect for bedrooms, offices, and living spaces, our O2 collection is curated for maximum air purification and minimal care.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400&h=450&fit=crop',
  },
]

export default function O2Plants() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c === 0 ? slides.length - 1 : c - 1))
  const next = () => setCurrent(c => (c === slides.length - 1 ? 0 : c + 1))

  const slide = slides[current]

  return (
    <section className="bg-bg py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-xl font-semibold text-center mb-8 border border-white/20 inline-flex px-5 py-1.5 rounded-full mx-auto block w-fit">
          Our Best o2
        </h2>

        <div className="bg-card-bg rounded-2xl border border-border-dark overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 relative min-h-[260px]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-contain p-6"
              />
            </div>
            <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-white font-semibold text-lg leading-snug mb-4">{slide.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-3">{slide.desc1}</p>
                <p className="text-text-muted text-sm leading-relaxed mb-6">{slide.desc2}</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="border border-white/30 text-white text-sm px-5 py-2 rounded-lg hover:bg-white/10 transition-all">
                  Explore
                </button>
                <button className="w-8 h-8 border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all" aria-label="Cart">
                  <ShoppingBag className="w-3.5 h-3.5 text-text-muted" />
                </button>
                <div className="ml-auto flex items-center gap-3">
                  <button onClick={prev} className="w-7 h-7 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/10 transition-all" aria-label="Previous">
                    <ChevronLeft className="w-4 h-4 text-text-muted" />
                  </button>
                  <span className="text-text-muted text-xs">0{current + 1}▸▸</span>
                  <button onClick={next} className="w-7 h-7 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/10 transition-all" aria-label="Next">
                    <ChevronRight className="w-4 h-4 text-text-muted" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/30'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
