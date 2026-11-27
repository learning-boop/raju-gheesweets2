import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Brand } from '../components/ui/Icon.jsx'
import Icon from '../components/ui/Icon.jsx'
import { Img } from '../components/ui/motion.jsx'
import { imgSrc } from '../data/images.js'
import { SITE, ext, shopStatus, telHref, waHref } from '../config/site.js'
import { useStore } from '../store/StoreContext.jsx'
import { scrollToId } from '../lib/motion.js'
import { BOX_FILM, CATEGORY_CARDS, GALLERY, GIFTING, HERO, REVIEWS, STORY_COPY, TRUST } from './content.js'
import { Fade, GoldRule, Heading, LineIcon, goTo } from './ui.jsx'

const ease = [0.25, 0.6, 0.3, 1]

/* Gold corner brackets drawn around the marble panel. */
function Corners() {
  return (
    <svg className="lx-corners" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14V0h14M86 0h14v14M100 86v14H86M14 100H0V86" fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* Picks the lighter video on phones, and plays it only while it is on screen
   and the tab is visible, so it costs no data or battery elsewhere. */
function useFilm(f) {
  const ref = useRef(null)
  const [src] = useState(() => (window.matchMedia('(max-width: 700px)').matches && f.phone) || f.video)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    let onScreen = false
    const sync = () => (onScreen && !document.hidden ? v.play().catch(() => {}) : v.pause())
    const io = new IntersectionObserver(
      ([e]) => {
        // play-once films start over each time they come back into view
        if (f.once && e.isIntersecting && !onScreen && v.ended) v.currentTime = 0
        onScreen = e.isIntersecting
        sync()
      },
      { threshold: f.once ? 0.45 : 0 },
    )
    io.observe(v)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [src, f.once])
  return [ref, src]
}

/* Film panel: the gift-box video loop (the lighter file on phones).
   Reduced-motion visitors get the still. */
function HeroFilm() {
  const reduced = useReducedMotion()
  const f = HERO.film
  const [ref, src] = useFilm(f)

  let media
  if (src && !reduced) {
    media = <video ref={ref} className="lx-film__media" src={src} poster={f.poster} autoPlay muted loop playsInline preload="auto" aria-label={f.alt} />
  } else if (src) {
    media = <img className="lx-film__media" src={f.still || f.poster} alt={f.alt} fetchPriority="high" decoding="async" />
  } else {
    media = <img className={`lx-film__media ${reduced ? '' : 'is-drifting'}`} src={imgSrc(f.photo, 1400)} alt={f.photo.alt} fetchPriority="high" decoding="async" />
  }

  return (
    <motion.div className="lx-film" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
      {media}
      <span className="lx-film__frame" aria-hidden="true" />
      <p className="lx-film__caption" lang="te">
        {SITE.taglineTe}
      </p>
    </motion.div>
  )
}

export function Hero() {
  const reduced = useReducedMotion()
  const { setCategory } = useStore()
  const { scrollY } = useScroll()
  const plateY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -40])
  const status = shopStatus()
  const style = new URLSearchParams(window.location.search).get('hero') || HERO.style
  const film = style === 'film'

  const shop = (e) => {
    e.preventDefault()
    setCategory('all')
    scrollToId('shop')
  }

  return (
    <section id="top" className={`lx-hero ${film ? 'lx-hero--film' : ''}`} aria-labelledby="hero-title">
      {film && <HeroFilm />}
      <div className="lx-container lx-hero__grid">
        <div className="lx-hero__copy">
          <motion.p className="lx-eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }}>
            {HERO.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="lx-hero__title">
            {HERO.title.map((line, i) => (
              <motion.span
                key={line}
                className={i === 1 ? 'lx-hero__title-em' : undefined}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.15 }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.55 }}>
            <GoldRule className="lx-hero__rule" width={140} />
            <p className="lx-hero__text">{HERO.text}</p>
            <div className="lx-hero__ctas">
              <a href="#shop" className="lx-btn lx-btn--gold" onClick={shop}>
                Shop Sweets
              </a>
              <a href="#gifting" className="lx-btn lx-btn--line" onClick={goTo('gifting')}>
                Explore Gift Boxes
              </a>
            </div>
            <p className="lx-hero__status">
              <span className={`lx-dot ${status.open ? 'is-open' : ''}`} aria-hidden="true" />
              {status.label} · {status.detail}
              <span className="lx-sep" aria-hidden="true" />
              {SITE.location}
            </p>
          </motion.div>
        </div>

        {!film && (
        <motion.div className="lx-hero__visual" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.1 }}>
          <div className="lx-hero__marble">
            <picture>
              <source media="(max-width: 700px)" srcSet="/images/marble-900.webp" />
              <img src="/images/marble.webp" alt="" className="lx-hero__marble-img" />
            </picture>
            <Corners />
          </div>
          <motion.div className="lx-hero__plate" style={{ y: plateY }}>
            <motion.img
              src="/images/hero-plate.webp"
              srcSet="/images/hero-plate-900.webp 900w, /images/hero-plate-1200.webp 1200w, /images/hero-plate.webp 1460w"
              sizes="(max-width: 900px) 92vw, 640px"
              width="1460"
              height="798"
              alt="A gold-rimmed plate on a banana leaf with laddus, kaju katli, barfi, peda and ariselu"
              fetchPriority="high"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.4, ease, delay: 0.25 }}
            />
          </motion.div>
          <p className="lx-hero__caption" lang="te">
            {SITE.taglineTe}
          </p>
        </motion.div>
        )}
      </div>
    </section>
  )
}

export function Trust() {
  return (
    <section className="lx-trust" aria-label="Why Raju Ghee Sweets">
      <ul className="lx-container lx-trust__list">
        {TRUST.map((t, i) => (
          <Fade as="li" key={t.title} delay={i * 0.08} className="lx-trust__item">
            <span className="lx-trust__icon">
              <LineIcon name={t.icon} size={30} />
            </span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </Fade>
        ))}
      </ul>
    </section>
  )
}

export function Categories() {
  const { setCategory } = useStore()
  const open = (id) => (e) => {
    e.preventDefault()
    setCategory(id)
    scrollToId('shop')
  }
  return (
    <section id="categories" className="lx-section" aria-labelledby="cat-title">
      <div className="lx-container">
        <Heading id="cat-title" eyebrow="Shop by category" title="Something Sweet for Everyone" />
        <div className="lx-cats">
          {CATEGORY_CARDS.map((c, i) => (
            <Fade key={c.id} delay={i * 0.08}>
              <a href="#shop" className="lx-cat" onClick={open(c.id)}>
                <span className="lx-cat__media">
                  <Img img={c.img} sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 300px" alt="" />
                </span>
                <span className="lx-cat__title">{c.title}</span>
                <span className="lx-cat__text">{c.text}</span>
                <span className="lx-cat__more">
                  Explore <Icon name="arrow" size={15} stroke={1.3} />
                </span>
              </a>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Wide cinematic band in the middle of the page: the box film with one line
   of spaced serif text over it. Shows the photo until a video is set. */
export function BoxFilm() {
  const reduced = useReducedMotion()
  const f = BOX_FILM
  const [ref, src] = useFilm(f)
  return (
    <section className="lx-band" aria-labelledby="band-title">
      <div className="lx-band__media">
        {src && !reduced ? (
          <video ref={ref} src={src} poster={f.poster || undefined} muted loop={!f.once} playsInline preload="metadata" aria-label={f.alt} />
        ) : src ? (
          <img src={f.still || f.poster} alt={f.alt} loading="lazy" decoding="async" />
        ) : (
          <Img img={f.photo} sizes="100vw" alt={f.alt} className={reduced ? '' : 'is-drifting'} />
        )}
      </div>
      <div className="lx-band__veil" aria-hidden="true" />
      <Fade className="lx-container lx-band__copy">
        <h2 id="band-title" className="lx-band__title">
          {f.title}
        </h2>
        <p className="lx-band__text">{f.text}</p>
        <a href="#gifting" className="lx-band__link" onClick={goTo('gifting')}>
          {f.cta} <Icon name="arrow" size={15} stroke={1.3} />
        </a>
      </Fade>
    </section>
  )
}

export function Gifting() {
  const { setCategory } = useStore()
  const open = (e) => {
    e.preventDefault()
    setCategory('gifts')
    scrollToId('shop')
  }
  return (
    <section id="gifting" className="lx-gift" aria-labelledby="gift-title">
      <div className="lx-gift__ornament" aria-hidden="true">
        <GoldRule width={220} />
      </div>
      <div className="lx-container lx-gift__inner">
      <Fade className="lx-gift__media">
        <img
          src={GIFTING.img.local}
          srcSet={GIFTING.img.srcSet}
          sizes="(max-width: 900px) 92vw, 720px"
          width="1672"
          height="941"
          alt={GIFTING.img.alt}
          loading="lazy"
          decoding="async"
        />
      </Fade>
      <Fade className="lx-gift__panel" delay={0.12}>
        <p className="lx-eyebrow">{GIFTING.eyebrow}</p>
        <h2 id="gift-title" className="lx-h2">
          {GIFTING.title}
        </h2>
        <GoldRule width={120} />
        <p className="lx-gift__text">{GIFTING.text}</p>
        <div className="lx-gift__ctas">
          <a href="#shop" className="lx-btn lx-btn--gold" onClick={open}>
            {GIFTING.cta}
          </a>
          <a href="#bulk" className="lx-link" onClick={goTo('bulk')}>
            Planning a wedding or event? Bulk orders <Icon name="arrow" size={14} stroke={1.3} />
          </a>
        </div>
      </Fade>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section id="story" className="lx-section lx-section--ivory" aria-labelledby="story-title">
      <div className="lx-container lx-story">
        <Fade className="lx-story__media">
          <div className="lx-story__arch" aria-hidden="true" />
          <img
            src="/images/hero-kitchen-1200.webp"
            srcSet="/images/hero-kitchen-900.webp 900w, /images/hero-kitchen-1200.webp 1200w, /images/hero-kitchen.webp 1698w"
            sizes="(max-width: 900px) 92vw, 560px"
            width="1698"
            height="926"
            loading="lazy"
            decoding="async"
            alt="A sweet maker pouring ghee into a kadai beside brass stands of jalebi, laddus and other sweets"
          />
        </Fade>
        <Fade className="lx-story__copy" delay={0.1}>
          <p className="lx-eyebrow">{STORY_COPY.eyebrow}</p>
          <h2 id="story-title" className="lx-h2">
            {STORY_COPY.title[0]}
            <br />
            <em>{STORY_COPY.title[1]}</em>
          </h2>
          <GoldRule width={120} />
          {STORY_COPY.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="lx-story__p">
              {p}
            </p>
          ))}
          <ul className="lx-story__points">
            {STORY_COPY.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="lx-story__quote">“{STORY_COPY.quote}”</p>
        </Fade>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="lx-section lx-section--pearl" aria-labelledby="reviews-title">
      <div className="lx-container">
        <Heading id="reviews-title" eyebrow="Kind words" title="From Our Customers" />
        {REVIEWS.length > 0 ? (
          <div className="lx-reviews">
            {REVIEWS.map((r, i) => (
              <Fade as="figure" key={r.name + i} delay={i * 0.08} className="lx-review">
                <span className="lx-review__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{r.quote}</blockquote>
                <figcaption>
                  {r.name}
                  {r.place && <span> · {r.place}</span>}
                </figcaption>
              </Fade>
            ))}
          </div>
        ) : (
          <Fade className="lx-review lx-review--invite">
            <span className="lx-review__mark" aria-hidden="true">
              “
            </span>
            <p className="lx-review__lead">Tasted our sweets? We would love to hear from you.</p>
            <p>Your review helps other families find us, and helps us keep every batch just right.</p>
            <a className="lx-btn lx-btn--line" href={SITE.mapsUrl} {...ext(SITE.mapsUrl)}>
              Share your review on Google
            </a>
          </Fade>
        )}
      </div>
    </section>
  )
}

export function StoreVisit() {
  const [status, setStatus] = useState(() => shopStatus())
  useEffect(() => {
    const t = setInterval(() => setStatus(shopStatus()), 60000)
    return () => clearInterval(t)
  }, [])
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(`${SITE.name}, ${SITE.address}`)}&output=embed`
  return (
    <section id="visit" className="lx-section" aria-labelledby="visit-title">
      <div className="lx-container lx-visit">
        <Fade className="lx-visit__copy">
          <p className="lx-eyebrow">Visit our store</p>
          <h2 id="visit-title" className="lx-h2">
            Come Say Hello in Vijayawada
          </h2>
          <GoldRule width={120} />
          <dl className="lx-visit__list">
            <div>
              <dt>
                <Icon name="pin" size={19} stroke={1.2} /> Address
              </dt>
              <dd>{SITE.address}</dd>
            </div>
            <div>
              <dt>
                <Icon name="clock" size={19} stroke={1.2} /> Opening hours
              </dt>
              <dd>
                Every day, 9 AM – 10 PM
                <span className="lx-visit__status">
                  <span className={`lx-dot ${status.open ? 'is-open' : ''}`} aria-hidden="true" /> {status.label} · {status.detail}
                </span>
              </dd>
            </div>
            <div>
              <dt>
                <Icon name="phone" size={19} stroke={1.2} /> Phone
              </dt>
              <dd>
                <a href={telHref}>{SITE.phone}</a>
              </dd>
            </div>
          </dl>
          <div className="lx-visit__ctas">
            {SITE.whatsapp ? (
              <a className="lx-btn lx-btn--gold" href={waHref()} {...ext(waHref())}>
                <Brand name="whatsapp" size={17} /> Chat on WhatsApp
              </a>
            ) : (
              <a className="lx-btn lx-btn--gold" href={telHref}>
                <Icon name="phone" size={17} stroke={1.4} /> Call the shop
              </a>
            )}
            <a className="lx-btn lx-btn--line" href={SITE.mapsUrl} {...ext(SITE.mapsUrl)}>
              Open in Google Maps
            </a>
          </div>
        </Fade>
        <Fade className="lx-visit__map" delay={0.1}>
          <iframe title={`Map to ${SITE.name}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Fade>
      </div>
    </section>
  )
}

export function Gallery() {
  const ig = SITE.social.instagram
  const handle = ig ? `@${ig.replace(/\/+$/, '').split('/').pop()}` : null
  const Tile = ig ? 'a' : 'div'
  return (
    <section className="lx-section lx-section--ivory" aria-labelledby="gallery-title">
      <div className="lx-container">
        <Heading id="gallery-title" eyebrow={handle || 'Moments'} title="Sweets, Gifting & Celebrations" />
        <div className="lx-gallery">
          {GALLERY.map((img, i) => (
            <Fade key={img.id ?? img.local} delay={(i % 3) * 0.06}>
              <Tile className="lx-gallery__tile" {...(ig ? { href: ig, ...ext(ig), 'aria-label': `${img.alt}, on Instagram` } : {})}>
                <Img img={img} sizes="(max-width: 640px) 50vw, 33vw" alt={ig ? '' : img.alt} />
                {ig && (
                  <span className="lx-gallery__hover" aria-hidden="true">
                    <LineIcon name="instagram" size={26} />
                  </span>
                )}
              </Tile>
            </Fade>
          ))}
        </div>
        {ig && (
          <div className="lx-center">
            <a className="lx-btn lx-btn--line" href={ig} {...ext(ig)}>
              Follow us on Instagram
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
