export default function StarRating({ rating, size = 'sm' }) {
  const starSize = size === 'sm' ? 'text-sm' : 'text-base'

  return (
    <div className={`flex items-center gap-0.5 ${starSize}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-200'}
        >
          ★
        </span>
      ))}
    </div>
  )
}
