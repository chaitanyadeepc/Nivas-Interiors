import { useEffect, useRef, useState } from 'react'
import { base, Link, useRouter } from './router.jsx'
import { business, consultation, pages, rooms } from './data.js'

export function Photo({ name, alt = '', sizes = '100vw', eager = false, className }) {
  return (
    <img
      className={className}
      src={`${base}/images/${name}.webp`}
      srcSet={`${base}/images/${name}-sm.webp 640w, ${base}/images/${name}.webp 1400w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.4a8.6 8.6 0 1 1 3.3 3.2z" />
      <path d="M9 8.2c-.9 1-.5 2.700 1.200 4.500s3.600 2.300 4.600 1.300l.5-.9-1.900-1.200-.9.700c-.9-.4-1.600-1.100-2-2l.7-.9L10 7.700z" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.500" y="3.500" width="17" height="17" rx="4.500" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r=".6" fill="currentColor" />
    </svg>
  )
}

const iconPaths = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',
  mail: 'M3.5 5.5h17v13h-17zM3.5 7l8.5 6.5L20.5 7',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.5-4 3.5-6 7.5-6s7 2 7.5 6',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  living: 'M5 11V7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5V11M3 12.5a2 2 0 0 1 4 0V14h10v-1.5a2 2 0 0 1 4 0V18H3zM5.5 18v2M18.5 18v2',
  kitchen: 'M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.5 12H5M19 12h2.5M9 4v3M12 3v4M15 4v3',
  bedroom: 'M3 19v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 16.5h18M5.5 11V6.5h13V11M9 11V9h6v2',
  wardrobe: 'M5 3.5h14v15H5zM12 3.5v15M10 10v2.5M14 10v2.5M7 18.5V21M17 18.5V21',
  pooja: 'M3.5 13h17c-.5 4-4 6.5-8.5 6.5S4 17 3.5 13zM12 4c2 2.2 2.5 3.5 2.5 4.5a2.5 2.5 0 0 1-5 0C9.5 7.5 10 6.2 12 4z',
  foyer: 'M6 21V3.5h12V21M3 21h18M14.5 12v1.5',
}

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

export function ConsultButton({ className = '', children = 'Book a consultation' }) {
  return (
    <a className={`button ${className}`} href={consultation} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />
      {children}
    </a>
  )
}

export function Header() {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    const wide = window.matchMedia('(min-width: 1181px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={`${base}/images/mark.webp`} alt="" width="60" height="68" />
          <span>Nivas Interiors</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {pages.slice(1).map((page) => (
            <Link key={page.to} to={page.to} aria-current={path === page.to ? 'page' : undefined}>
              {page.label}
            </Link>
          ))}
        </nav>
        <ConsultButton className="header-cta" />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div id="menu" className="menu" data-open={open || undefined}>
        <nav aria-label="Mobile">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              aria-current={path === page.to ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <strong>{page.label}</strong>
              <span>{page.note}</span>
            </Link>
          ))}
        </nav>
        <ConsultButton />
      </div>
    </header>
  )
}

export function PageHead({ title, photos, children }) {
  return (
    <div className="page-head wrap">
      <div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      {photos && (
        <div className="page-towers">
          {photos.map((name) => <span key={name}><Photo name={name} sizes="640px" /></span>)}
        </div>
      )}
    </div>
  )
}

export function Connect() {
  return (
    <section className="connect">
      <div className="wrap connect-row">
        <h2>Your dream home starts with a conversation.</h2>
        <div>
          <p>Tell Manoj what you have in mind. A few photos of the room are enough to begin.</p>
          <ConsultButton className="button-tan" />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <img className="footer-logo" src={`${base}/images/logo.webp`} alt="Nivas Interiors. Where imagination meets reality" width="900" height="438" loading="lazy" />
          <p>Living rooms, kitchens, bedrooms, wardrobes, pooja rooms and entrances, designed by {business.owner}.</p>
          <div className="footer-social">
            <a href={consultation} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
            <a href={business.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon />Instagram</a>
          </div>
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          {pages.map((page) => <Link key={page.to} to={page.to}>{page.label}</Link>)}
        </nav>
        <nav aria-label="Rooms">
          <h2>Rooms</h2>
          {rooms.map((room) => <Link key={room.id} to={`/services#${room.id}`}><Icon name={room.id} />{room.short}</Link>)}
        </nav>
        <div className="footer-contact">
          <h2>Contact</h2>
          <p><Icon name="user" />{business.owner}</p>
          <a href={business.tel}><Icon name="phone" />{business.phone}</a>
          <a className="footer-email" href={`mailto:${business.email}`}><Icon name="mail" />{business.email}</a>
          <Link to="/contact#map"><Icon name="pin" />{business.place}</Link>
        </div>
      </div>
      <div className="wrap footer-note">
        <p>© {new Date().getFullYear()} {business.name}</p>
      </div>
    </footer>
  )
}
