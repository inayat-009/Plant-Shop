import Image from 'next/image'

const reviews = [
  {
    id: 1,
    name: 'Shelly Rus...',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
    stars: 4,
    text: 'Just got my hands on some absolutely awesome plants, and I couldn\'t be happier!',
  },
  {
    id: 2,
    name: 'Lula Rolfson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    stars: 5,
    text: 'Each one has its own unique charm and personality, and they\'ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.',
  },
  {
    id: 3,
    name: 'Carol Huels',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',
    stars: 4,
    text: 'It\'s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!',
  },
]

export default function CustomerReviews() {
  return (
    <section className="bg-bg py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white text-xl font-semibold text-center mb-8 border border-white/20 inline-flex px-5 py-1.5 rounded-full mx-auto block w-fit">
          Customer Review
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div key={review.id} className="bg-card-bg rounded-2xl p-5 border border-border-dark">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
                  <Image src={review.avatar} alt={review.name} width={36} height={36} className="object-cover" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{review.name}</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`text-xs ${s <= review.stars ? 'text-yellow-400' : 'text-gray-700'}`}>★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-text-muted text-xs leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
