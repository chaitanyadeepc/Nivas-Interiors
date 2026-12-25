import { createContext, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

// Empty at a domain root, '/Nivas-Interiors' on GitHub Pages
export const base = import.meta.env.BASE_URL.replace(/\/$/, '')

const RouterContext = createContext(null)
const read = () => ({
  path: window.location.pathname.slice(base.length).replace(/\/+$/, '') || '/',
  search: window.location.search,
})

export function withTransition(update, className) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) {
    flushSync(update)
    return
  }
  const root = document.documentElement
  if (className) root.classList.add(className)
  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => className && root.classList.remove(className))
}

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(read)

  useEffect(() => {
    const onPop = () => flushSync(() => setLocation(read()))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to) => {
    withTransition(() => {
      window.history.pushState(null, '', base + to)
      flushSync(() => setLocation(read()))
      const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    })
  }

  return <RouterContext.Provider value={{ ...location, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

export function Link({ to, onClick, ...props }) {
  const { navigate } = useRouter()
  const handleClick = (event) => {
    onClick?.(event)
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return <a href={base + to} onClick={handleClick} {...props} />
}
