import { useEffect } from 'react'

/**
 * Updates document title and meta description per route for SEO and accessibility.
 */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title
    }
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', description)
      }
    }
  }, [title, description])
}
