import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon, { Brand } from '../components/ui/Icon.jsx'
import { Logo } from '../components/ui/Ornaments.jsx'
import { SITE, ext, telHref, waHref } from '../config/site.js'
import { CREDITS } from '../data/images.js'
import { useStore } from '../store/StoreContext.jsx'
import { scrollToId } from '../lib/motion.js'
import { ANNOUNCEMENTS, CATEGORY_CARDS } from './content.js'
import { GoldRule, goTo } from './ui.jsx'

export const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'shop', label: 'Shop Sweets', category: 'all' },
  { id: 'categories', label: 'Categories' },
  { id: 'gifting', label: 'Gift Collections' },
  { id: 'story', label: 'Our Story' },
  { id: 'visit', label: 'Contact' },
]

export function AnnouncementBar() {
  return (
    <div className="lx-announce" role="note">
      <ul>
        {ANNOUNCEMENTS.map((a, i) => (
          <li key={a} className={i > 0 ? 'lx-announce__extra' : undefined}>
            {a}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function LuxHeader() {
  const { count, bump, openDrawer, openSearch, setCategory } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!menu) return
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menu])

  const go = (n) => (e) => {
    e.preventDefault()
    setMenu(false)
    if (n.category) setCategory(n.category)
    // let the menu close before measuring the page
    window.setTimeout(() => scrollToId(n.id), menu ? 260 : 0)
  }

  return (
    <header className={`lx-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="lx-header__bar lx-container">
        <a href="#top" className="lx-header__logo" onClick={go(NAV[0])} aria-label={`${SITE.name}, home`}>
          <Logo eager />
        </a>

        <nav className="lx-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n)}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="lx-header__icons">
          <button type="button" className="lx-icon" onClick={openSearch} aria-label="Search sweets">
            <Icon name="search" size={20} stroke={1.4} />
          </button>
          <button type="button" className="lx-icon" onClick={openDrawer} aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
            <Icon name="bag" size={20} stroke={1.4} />
            {count > 0 && (
              <motion.span key={bump} className="lx-icon__count" initial={bump ? { scale: 1.5 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 16 }}>
                {count}
              </motion.span>
            )}
          </button>
          <button type="button" className="lx-icon lx-icon--menu" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} aria-controls="lx-menu">
            <Icon name="menu" size={22} stroke={1.4} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div className="lx-menu-wrap" onClick={() => setMenu(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside
              id="lx-menu"
              className="lx-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              onClick={(e) => e.stopPropagation()}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.3, 0.7, 0.2, 1] }}
            >
              <div className="lx-menu__top">
                <Logo className="lx-menu__logo" />
                <button type="button" className="lx-icon" onClick={() => setMenu(false)} aria-label="Close menu" autoFocus>
                  <Icon name="close" size={22} stroke={1.4} />
                </button>
              </div>
              <nav aria-label="Menu">
                {NAV.map((n) => (
                  <a key={n.id} href={`#${n.id}`} onClick={go(n)}>
                    {n.label}
                  </a>
                ))}
                <a href="#bulk" onClick={go({ id: 'bulk' })}>
                  Bulk Orders
                </a>
              </nav>
              <div className="lx-menu__foot">
                <a href={telHref}>
                  <Icon name="phone" size={17} stroke={1.4} /> {SITE.phone}
                </a>
                <p>{SITE.hours}</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

const YEAR = new Date().getFullYear()

export function LuxFooter() {
  const { setCategory } = useStore()
  const [credits, setCredits] = useState(false)
  const pick = (id) => (e) => {
    e.preventDefault()
    setCategory(id)
    scrollToId('shop')
  }
  const socials = [
    { name: 'whatsapp', label: 'WhatsApp', href: SITE.whatsapp ? waHref() : '' },
    { name: 'instagram', label: 'Instagram', href: SITE.social.instagram },
    { name: 'facebook', label: 'Facebook', href: SITE.social.facebook },
    { name: 'youtube', label: 'YouTube', href: SITE.social.youtube },
  ].filter((s) => s.href)
  const legal = (SITE.legal || []).filter((l) => l.href)
  const photos = CREDITS.filter((c) => c.provider !== 'local')

  return (
    <footer className="lx-footer">
      <div className="lx-container lx-footer__grid">
        <div className="lx-footer__brand">
          <Logo className="lx-footer__logo" />
          <p className="lx-footer__te" lang="te">
            {SITE.taglineTe}
          </p>
          <p>Traditional ghee sweets, Andhra specials and gift boxes from Vijayatakies Centre, Vijayawada.</p>
          {socials.length > 0 && (
            <ul className="lx-socials" aria-label="Follow us">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} aria-label={s.label} {...ext(s.href)}>
                    <Brand name={s.name} size={16} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lx-footer__col">
          <h2>Shop</h2>
          <ul>
            {CATEGORY_CARDS.map((c) => (
              <li key={c.id}>
                <a href="#shop" onClick={pick(c.id)}>
                  {c.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#shop" onClick={pick('hots')}>
                Sweets &amp; Hots
              </a>
            </li>
          </ul>
        </div>

        <div className="lx-footer__col">
          <h2>Useful Links</h2>
          <ul>
            <li>
              <a href="#story" onClick={goTo('story')}>
                Our Story
              </a>
            </li>
            <li>
              <a href="#gifting" onClick={goTo('gifting')}>
                Gift Collections
              </a>
            </li>
            <li>
              <a href="#bulk" onClick={goTo('bulk')}>
                Bulk Orders
              </a>
            </li>
            <li>
              <a href="#visit" onClick={goTo('visit')}>
                Visit &amp; Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="lx-footer__col lx-footer__contact">
          <h2>Contact</h2>
          <p>
            <Icon name="pin" size={17} stroke={1.3} />
            <a href={SITE.mapsUrl} {...ext(SITE.mapsUrl)}>
              {SITE.address}
            </a>
          </p>
          <p>
            <Icon name="phone" size={17} stroke={1.3} />
            <a href={telHref}>{SITE.phone}</a>
          </p>
          <p>
            <Icon name="clock" size={17} stroke={1.3} />
            <span>{SITE.hours}</span>
          </p>
        </div>
      </div>

      <GoldRule className="lx-footer__rule" width={220} />

      <div className="lx-container lx-footer__bottom">
        <p>
          © {YEAR} {SITE.name}. All rights reserved.
        </p>
        <ul className="lx-footer__legal">
          {legal.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <button type="button" aria-expanded={credits} aria-controls="lx-credits" onClick={() => setCredits((c) => !c)}>
              Photo credits
            </button>
          </li>
        </ul>
      </div>
      <AnimatePresence initial={false}>
        {credits && (
          <motion.div id="lx-credits" className="lx-container lx-footer__credits" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <ul>
              {photos.map((c) => (
                <li key={c.key}>
                  <a href={c.page} target="_blank" rel="noopener noreferrer">
                    {c.alt}
                  </a>{' '}
                  by {c.by} on {c.provider === 'pexels' ? 'Pexels' : 'Unsplash'}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
