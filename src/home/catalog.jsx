import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../components/ui/Icon.jsx'
import { Img } from '../components/ui/motion.jsx'
import { rupees } from '../config/site.js'
import { BESTSELLERS, PRODUCTS, productById } from '../data/products.js'
import { useStore } from '../store/StoreContext.jsx'
import { COLLECTIONS } from './content.js'
import { Fade, Heading } from './ui.jsx'

/*
 * Weight choices. The cart counts packs of the product's own unit, so
 * "1 kg" of a 500 g sweet adds two packs. Products sold by the box or
 * platter have no choice.
 */
const grams = (unit) => {
  const m = /^(\d+)\s*(g|kg)$/i.exec(unit.trim())
  return m ? Number(m[1]) * (m[2].toLowerCase() === 'kg' ? 1000 : 1) : null
}
const fmtGrams = (g) => (g >= 1000 ? `${+(g / 1000).toFixed(2)} kg` : `${g} g`)

export function weightOptions(p) {
  const g = grams(p.unit)
  if (!g) return []
  return [1, 2].map((packs) => ({ packs, label: fmtGrams(g * packs) }))
}

/** "1.5 kg" or "2 × box · 500 g": how much of a product is in the cart. */
export function amountInCart(p, packs) {
  const g = grams(p.unit)
  return g ? fmtGrams(g * packs) : `${packs} × ${p.unit}`
}

export function LuxCard({ product: p, priority = false }) {
  const { cart, add } = useStore()
  const options = weightOptions(p)
  const [packs, setPacks] = useState(1)
  const [added, setAdded] = useState(false)
  const inCart = cart[p.id] || 0
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onAdd = () => {
    add(p.id, packs)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="lx-card">
      <div className="lx-card__media">
        <Img img={p.img} priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 300px" alt={p.img.alt} />
      </div>
      <div className="lx-card__body">
        <p className="lx-card__te" lang="te">
          {p.te}
        </p>
        <h3 className="lx-card__name">{p.name}</h3>
        <p className="lx-card__note">{p.note}</p>

        <div className="lx-card__row">
          <p className="lx-card__price">
            {rupees(p.price * packs)}
            {!options.length && <small> / {p.unit}</small>}
          </p>
          {options.length > 0 && (
            <div className="lx-weights" role="radiogroup" aria-label={`Weight of ${p.name}`}>
              {options.map((o) => (
                <button key={o.packs} type="button" role="radio" aria-checked={packs === o.packs} className={packs === o.packs ? 'is-on' : ''} onClick={() => setPacks(o.packs)}>
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button type="button" className={`lx-btn lx-btn--line lx-card__add ${added ? 'is-added' : ''}`} onClick={onAdd}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={added ? 'y' : 'n'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              {added ? (
                <>
                  <Icon name="check" size={16} stroke={1.6} /> Added to cart
                </>
              ) : (
                <>Add to cart</>
              )}
            </motion.span>
          </AnimatePresence>
        </button>
        <p className="lx-card__incart" aria-live="polite">
          {inCart > 0 ? `In your cart: ${amountInCart(p, inCart)}` : ' '}
        </p>
      </div>
    </article>
  )
}

export function Bestsellers() {
  const items = BESTSELLERS.map((id) => productById[id]).filter(Boolean)
  return (
    <section id="bestsellers" className="lx-section lx-section--pearl" aria-labelledby="best-title">
      <div className="lx-container">
        <Heading id="best-title" eyebrow="Loved at our counter" title="Best Sellers" text="The sweets our customers come back for, made fresh every morning." />
        <div className="lx-grid lx-grid--4">
          {items.map((p, i) => (
            <Fade key={p.id} delay={i * 0.06}>
              <LuxCard product={p} />
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

const FIRST = 8 // cards shown before "Show all"
// In "All Sweets" the best sellers go last; they already have their own row.
const ALL = [...PRODUCTS.filter((p) => !BESTSELLERS.includes(p.id)), ...PRODUCTS.filter((p) => BESTSELLERS.includes(p.id))]

export function ShopAll() {
  const { category, setCategory } = useStore()
  const active = COLLECTIONS.find((c) => c.id === category) ?? COLLECTIONS[0]
  const list = useMemo(() => (active.id === 'all' ? ALL : PRODUCTS.filter(active.match)), [active])
  const [open, setOpen] = useState(null)
  const expanded = open === active.id
  const shown = expanded ? list : list.slice(0, FIRST)
  const tabs = useRef(null)

  const onKey = (e) => {
    const i = COLLECTIONS.indexOf(active)
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null
    if (n === null) return
    e.preventDefault()
    const next = COLLECTIONS[(n + COLLECTIONS.length) % COLLECTIONS.length]
    setCategory(next.id)
    tabs.current?.querySelector(`#lx-tab-${next.id}`)?.focus()
  }

  return (
    <section id="shop" className="lx-section" aria-labelledby="shop-title">
      <div className="lx-container">
        <Heading id="shop-title" eyebrow="The full collection" title="Shop Our Sweets" text="Add your favourites to the cart and send the order to us on WhatsApp, or pick it up at our shop." />

        <div className="lx-tabs" role="tablist" aria-label="Collections" ref={tabs} onKeyDown={onKey}>
          {COLLECTIONS.map((c) => (
            <button
              key={c.id}
              id={`lx-tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={c.id === active.id}
              aria-controls="lx-shop-panel"
              tabIndex={c.id === active.id ? 0 : -1}
              className={c.id === active.id ? 'is-on' : ''}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
              {c.id === active.id && <motion.span layoutId="lx-tab-line" className="lx-tabs__line" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            </button>
          ))}
        </div>
        <p className="lx-shop__count" aria-live="polite">
          {list.length} {list.length === 1 ? 'item' : 'items'}
        </p>

        <div id="lx-shop-panel" role="tabpanel" aria-labelledby={`lx-tab-${active.id}`} className="lx-grid lx-grid--4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: Math.min(i, 7) * 0.03 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <LuxCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {list.length > FIRST && (
          <div className="lx-center">
            <button type="button" className="lx-btn lx-btn--line" aria-expanded={expanded} aria-controls="lx-shop-panel" onClick={() => setOpen(expanded ? null : active.id)}>
              {expanded ? 'Show fewer' : `Show all ${list.length} items`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
