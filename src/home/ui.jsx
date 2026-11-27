import { motion } from 'framer-motion'
import Icon from '../components/ui/Icon.jsx'
import { scrollToId } from '../lib/motion.js'

/** Thin line icons. Uses the shared set, plus a few drawn here. */
export function LineIcon({ name, size = 30 }) {
  if (name === 'heart')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5z" />
        <path d="M17.6 3.2v2.4M16.4 4.4h2.4" />
      </svg>
    )
  if (name === 'instagram')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    )
  return <Icon name={name} size={size} stroke={1.1} />
}

/** Fine gold ornament: line, diamond, line. */
export function GoldRule({ className = '', width = 120 }) {
  return (
    <svg className={`lx-rule ${className}`} width={width} height="10" viewBox={`0 0 ${width} 10`} aria-hidden="true">
      <line x1="0" y1="5" x2={width / 2 - 9} y2="5" stroke="currentColor" strokeWidth="0.8" />
      <path d={`M${width / 2} 1 L${width / 2 + 4} 5 L${width / 2} 9 L${width / 2 - 4} 5 Z`} fill="none" stroke="currentColor" strokeWidth="0.8" />
      <line x1={width / 2 + 9} y1="5" x2={width} y2="5" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  )
}

/** Section heading: small gold eyebrow, serif title, optional line of text. */
export function Heading({ id, eyebrow, title, text, align = 'center', as: H = 'h2' }) {
  return (
    <Fade className={`lx-heading lx-heading--${align}`}>
      {eyebrow && <p className="lx-eyebrow">{eyebrow}</p>}
      <H id={id} className="lx-h2">
        {title}
      </H>
      {align === 'center' && <GoldRule className="lx-heading__rule" />}
      {text && <p className="lx-heading__text">{text}</p>}
    </Fade>
  )
}

/** Subtle fade-in when scrolled into view. */
export function Fade({ as = 'div', children, delay = 0, className = '', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.25, 0.6, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Click handler that scrolls to a section without changing the URL. */
export const goTo = (id) => (e) => {
  e?.preventDefault()
  scrollToId(id)
}
