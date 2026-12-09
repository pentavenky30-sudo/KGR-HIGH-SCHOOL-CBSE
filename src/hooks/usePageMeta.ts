import { useEffect } from 'react'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title

    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute('content', description)
    } else {
      const element = document.createElement('meta')
      element.setAttribute('name', 'description')
      element.setAttribute('content', description)
      document.head.appendChild(element)
    }
  }, [title, description])
}
