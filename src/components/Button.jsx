/**
 * Reusable Button component
 * variant: 'primary' | 'outline' | 'ghost'
 * size: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  href,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-ninja-orange focus:ring-offset-2 focus:ring-offset-ninja-darker'

  const variants = {
    primary:
      'bg-gradient-to-r from-ninja-orange to-orange-400 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95',
    outline:
      'border-2 border-ninja-orange text-ninja-orange hover:bg-ninja-orange hover:text-white hover:scale-105 active:scale-95',
    ghost:
      'text-ninja-subtle hover:text-white hover:bg-white/10 active:scale-95',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a id={props.id} href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button id={props.id} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
