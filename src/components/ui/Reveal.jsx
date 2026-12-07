import { useEffect, useRef } from 'react'

/**
 * Reusable scroll-reveal wrapper using IntersectionObserver.
 * - Mutates DOM classes directly so scrolling never triggers React re-renders.
 * - Reveals once per mount (does not replay when scrolling back up).
 * - Leaves content visible by default if JS or IntersectionObserver is unavailable,
 *   and respects `prefers-reduced-motion: reduce`.
 */
export default function Reveal({
  as = 'div',
  children,
  delay = 0,
  className = '',
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
  style,
  ...props
}) {
  const Component = as
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-visible')
      return undefined
    }

    el.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
            break
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [threshold, rootMargin])

  const mergedStyle = delay
    ? { ...style, '--reveal-delay': `${delay}ms` }
    : style

  return (
    <Component ref={ref} className={className} style={mergedStyle} {...props}>
      {children}
    </Component>
  )
}
