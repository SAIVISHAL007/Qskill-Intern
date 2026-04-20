/**
 * CourseCard component
 * Props: image, title, description, tag, price, badge
 */
export default function CourseCard({ image, title, description, tag, price, badge }) {
  return (
    <article className="group relative bg-ninja-card border border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-ninja-orange/20 hover:border-ninja-orange/40">
      {/* Badge */}
      {badge && (
        <span className="absolute top-3 left-3 z-10 bg-ninja-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
          {badge}
        </span>
      )}

      {/* Course image */}
      <div className="relative overflow-hidden h-44 bg-gradient-to-br from-ninja-gray to-ninja-darker flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-500/20 via-ninja-gray to-ninja-darker flex items-center justify-center">
            <svg className="w-16 h-16 text-ninja-orange/40" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ninja-card via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Tag */}
        {tag && (
          <span className="inline-block text-xs font-medium text-ninja-orange bg-ninja-orange/10 border border-ninja-orange/20 px-3 py-1 rounded-full w-fit">
            {tag}
          </span>
        )}

        {/* Title */}
        <h3 className="text-white font-semibold text-lg leading-snug group-hover:text-ninja-orange transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-ninja-muted text-sm leading-relaxed line-clamp-2 flex-1">
          {description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-auto">
          <span className="text-ninja-orange font-bold text-lg">{price}</span>
          <button
            id={`course-card-btn-${title?.replace(/\s+/g, '-').toLowerCase().slice(0, 20)}`}
            className="text-sm font-semibold text-white bg-ninja-orange/20 hover:bg-ninja-orange border border-ninja-orange/30 hover:border-ninja-orange px-4 py-1.5 rounded-lg transition-all duration-300"
          >
            Explore →
          </button>
        </div>
      </div>
    </article>
  )
}
