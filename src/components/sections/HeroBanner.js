import Image from 'next/image'
import { Play, ShoppingBag } from 'lucide-react'

export default function HeroBanner() {
  return (
    <section className="min-h-screen bg-bg pt-20 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&h=900&fit=crop')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/40 to-bg/80" />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="pt-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              Earth's Exhale
            </h1>
            <p className="text-text-muted text-sm leading-relaxed mb-8 max-w-sm">
              "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
              environment and its essential role in sustaining life.
            </p>
            <div className="flex items-center gap-4 mb-12">
              <button className="bg-transparent border border-white/40 text-white text-sm px-6 py-2.5 rounded-full hover:bg-white/10 transition-all">
                Buy Now
              </button>
              <button className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors">
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-white" />
                </div>
                Live Demo...
              </button>
            </div>

            <div className="bg-card-bg/80 backdrop-blur-sm rounded-2xl p-4 inline-flex items-start gap-3 max-w-xs border border-border-dark">
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-green-800">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop"
                  alt="Ronnie Hamill"
                  width={36}
                  height={36}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Ronnie Hamill</p>
                <div className="flex gap-0.5 my-1">
                  {[1,2,3,4].map(s => <span key={s} className="text-yellow-400 text-xs">★</span>)}
                  <span className="text-gray-600 text-xs">★</span>
                </div>
                <p className="text-text-muted text-xs leading-relaxed">
                  I can't express how thrilled I am with my new natural plants! They bring such a
                  fresh and vibrant energy to my home.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-4">
            <div className="bg-card-bg/90 backdrop-blur-sm rounded-2xl p-4 w-56 border border-border-dark">
              <div className="w-full h-36 relative mb-3">
                <Image
                  src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=200&fit=crop"
                  alt="Aglaonema plant"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-text-muted text-xs mb-1">Indoor Plant</p>
              <p className="text-white font-semibold text-sm mb-3">Aglaonema plant</p>
              <button className="w-full border border-white/30 text-white text-xs py-2 rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <ShoppingBag className="w-3 h-3" /> Buy Now
              </button>
              <div className="flex gap-1 mt-3 justify-center">
                <span className="w-4 h-1 bg-white rounded-full" />
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="w-1 h-1 bg-white/30 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="absolute inset-x-0 top-0 flex items-center justify-center">
            <h2 className="text-white font-bold text-2xl bg-bg/70 px-6 py-1 rounded-full z-10">
              Our Trendy plants
            </h2>
          </div>
          <div className="h-64 sm:h-80 relative overflow-hidden rounded-t-3xl">
            <Image
              src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=1200&h=500&fit=crop"
              alt="Trendy plants background"
              fill
              className="object-cover opacity-60"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
