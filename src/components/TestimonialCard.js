import Image from 'next/image'
import StarRating from '@/components/ui/StarRating'

export default function TestimonialCard({ review }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex items-center gap-1 mb-4">
        <StarRating rating={review.rating} size="base" />
      </div>

      <blockquote className="text-text-dark text-sm leading-relaxed flex-1 mb-6">
        &ldquo;{review.review}&rdquo;
      </blockquote>

      <div className="flex items-center gap-3">
        <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
          <Image src={review.avatar} alt={review.name} fill className="object-cover" />
        </div>
        <div>
          <p className="font-semibold text-text-dark text-sm">{review.name}</p>
          <p className="text-text-muted text-xs">{review.location}</p>
        </div>
        <div className="ml-auto">
          <span className="text-xs text-primary font-medium bg-accent/30 px-2.5 py-1 rounded-full">
            Verified
          </span>
        </div>
      </div>
    </div>
  )
}
