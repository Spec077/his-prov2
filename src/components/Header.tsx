import { Link } from '@tanstack/react-router'
import { ChevronRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Platform', to: '/' },
  { label: 'Patients', to: '/' },
  { label: 'Operations', to: '/' },
  { label: 'About', to: '/about' },
]

export default function Header() {
  const [isFloating, setIsFloating] = useState(false)

  useEffect(() => {
    const heroStartButton = document.querySelector('.hero-actions .hero-primary')
    const desktopQuery = window.matchMedia('(min-width: 901px)')

    if (!heroStartButton) {
      return
    }

    let observer: IntersectionObserver | null = null

    const syncFloatingObserver = () => {
      if (!desktopQuery.matches) {
        observer?.disconnect()
        observer = null
        setIsFloating(false)
        return
      }

      if (observer) {
        return
      }

      observer = new IntersectionObserver(
      ([entry]) => {
        setIsFloating(!entry.isIntersecting)
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '0px',
      },
    )

      observer.observe(heroStartButton)
    }

    syncFloatingObserver()
    desktopQuery.addEventListener('change', syncFloatingObserver)

    return () => {
      desktopQuery.removeEventListener('change', syncFloatingObserver)
      observer?.disconnect()
    }
  }, [])

  return (
    <header className={isFloating ? 'site-header is-floating' : 'site-header'}>
      <div className="header-shell">
        <Link to="/" className="brand-link" aria-label="HIS.pro home">
          <span className="brand-mark">
            <img src="/logo-dwcOvaWw.png" alt="" />
          </span>
          <span className="brand-name">HIS.pro</span>
        </Link>

        <input id="mobile-nav-toggle" className="nav-toggle" type="checkbox" />
        <label className="mobile-nav-button open" htmlFor="mobile-nav-toggle">
          <Menu size={20} aria-hidden="true" />
          <span className="sr-only">Open navigation</span>
        </label>

        <nav className="main-nav" aria-label="Primary navigation">
          <label className="mobile-nav-button close" htmlFor="mobile-nav-toggle">
            <X size={20} aria-hidden="true" />
            <span className="sr-only">Close navigation</span>
          </label>

          <div className="nav-links">
            {navItems.map((item) => (
              <Link key={item.label} to={item.to} className="nav-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="header-actions">
            <a className="demo-button" href="">
              Get started
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
