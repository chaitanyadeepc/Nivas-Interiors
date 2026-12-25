import { useEffect } from 'react'
import { useRouter } from './router.jsx'
import { Connect, Footer, Header, WhatsAppIcon } from './components.jsx'
import { consultation } from './data.js'
import Home from './pages/Home.jsx'
import Designs from './pages/Designs.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Process from './pages/Process.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const routes = {
  '/': [Home, 'Nivas Interiors | Home interiors by Manoj Jagadeesh'],
  '/designs': [Designs, 'Our Designs | Nivas Interiors'],
  '/services': [Services, 'Services | Nivas Interiors'],
  '/about': [About, 'About Us | Nivas Interiors'],
  '/process': [Process, 'Our Process | Nivas Interiors'],
  '/contact': [Contact, 'Contact | Nivas Interiors'],
}

export default function App() {
  const { path } = useRouter()
  const [Page, title] = routes[path] ?? [NotFound, 'Page not found | Nivas Interiors']

  useEffect(() => {
    document.title = title
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.dataset.reveal = 'in'
        observer.unobserve(entry.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [path, title])

  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} key={path}>
        <Page />
      </main>
      {path !== '/contact' && <Connect />}
      <Footer />
      {path !== '/contact' && (
        <a className="float" href={consultation} target="_blank" rel="noopener noreferrer" aria-label="Chat with Nivas Interiors on WhatsApp">
          <WhatsAppIcon />
        </a>
      )}
    </>
  )
}
