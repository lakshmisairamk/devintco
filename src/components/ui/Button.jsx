import { Link } from 'react-router-dom'

/**
 * Reusable button/link component styled for the DEVINTCO design system.
 * Renders a React Router <Link> when `to` is provided, otherwise a <button>.
 */
function Button({
  children,
  to,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer'

  const variants = {
    primary:
      'bg-lab-violet text-white border border-lab-violet-glow/60 shadow-[0_0_24px_rgba(124,58,237,0.35)] hover:bg-lab-violet-glow hover:shadow-[0_0_32px_rgba(34,211,238,0.3)] hover:border-lab-cyan-glow/60',
    secondary:
      'bg-lab-surface/70 text-lab-silver border border-lab-border backdrop-blur-sm hover:border-lab-cyan/60 hover:text-white hover:bg-lab-navy/90',
  }

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={combinedClassName} {...props}>
      {children}
    </button>
  )
}

export default Button
