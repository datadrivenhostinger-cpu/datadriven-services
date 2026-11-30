import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'

export const SITE = '/'

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function CountUp({ to }: { to: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(to)
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1600, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref}>{n}</span>
}

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={`h-4 w-4 shrink-0 ${className}`} aria-hidden>
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
)

type BtnProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'dark' | 'outline' | 'outline-light'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}
const V = {
  primary: 'bg-navy text-white hover:bg-ember-deep hover:text-white',
  dark: 'bg-navy text-white hover:bg-ember-deep hover:text-white',
  outline: 'border border-ink/15 bg-white text-ink hover:border-ember hover:text-ember-deep',
  'outline-light': 'border border-ink/15 bg-white text-ink hover:border-ember hover:text-ember-deep',
}
export function Button({ children, href, variant = 'primary', className = '', type = 'button', disabled = false }: BtnProps) {
  const cls = `group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-7 text-[15px] font-bold shadow-[0_8px_20px_-10px_rgb(19_18_16/0.35)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${V[variant]} ${className}`
  const inner = (
    <>
      {children}
      <Arrow className="transition-transform duration-300 group-hover/btn:translate-x-1" />
    </>
  )
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <button type={type} disabled={disabled} className={cls}>{inner}</button>
  )
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean; n?: string }) {
  return (
    <div className={`mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[13px] ${dark ? 'bg-white/10 text-paper' : 'bg-white text-ink shadow-card'}`}>
      <span className="h-2 w-2 rounded-full bg-ember" />
      {children}
    </div>
  )
}

export function H2({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <h2 className={`font-display text-[clamp(1.66rem,5vw,3.14rem)] font-bold leading-[1.05] tracking-[-0.03em] ${dark ? 'text-paper' : 'text-ink'} ${className}`}>
      {children}
    </h2>
  )
}

export const Lead = ({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) => (
  <p className={`text-[15.5px] leading-[1.75] ${dark ? 'text-paper/70' : 'text-ink/70'} ${className}`}>{children}</p>
)

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14 ${className}`}>{children}</div>
)

export const QuoteMark = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 48 36" className={className} fill="currentColor" aria-hidden>
    <path d="M0 36V20C0 8 6 1.5 18 0v7c-6 1.2-8.6 4.6-8.6 9H18v20H0Zm27 0V20C27 8 33 1.5 45 0v7c-6 1.2-8.6 4.6-8.6 9H45v20H27Z" />
  </svg>
)

const fieldLight =
  'w-full rounded-2xl border border-ink/15 bg-white px-5 py-4 text-[16px] text-ink outline-none transition placeholder:text-ink/45 focus:border-ember focus:bg-white focus:ring-2 focus:ring-ember/20'
const fieldDark =
  'w-full rounded-2xl border-0 bg-paper/10 px-5 py-4 text-[16px] text-paper outline-none transition placeholder:text-paper/55 focus:bg-paper/15 focus:ring-2 focus:ring-ember'

export function ContactForm({ light = false }: { light?: boolean }) {
  const field = light ? fieldLight : fieldDark
  const labelCls = light ? 'block mb-1.5 text-[13px] font-semibold text-ink/70' : 'sr-only'
  const uid = useId()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [services, setServices] = useState<string[]>([])

  const SERVICE_OPTIONS = ['SMM', 'SEO', 'Web Development', 'Ads', 'Email Marketing', 'Others']

  function toggleService(s: string) {
    setServices((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s])
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          phone: fd.get('tel'),
          message: fd.get('message'),
          services: services.length ? services.join(', ') : 'Not specified',
        }),
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Failed')
      setSent(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className={`rounded-2xl p-8 text-center ${light ? 'bg-stone text-ink' : 'bg-paper/10 text-paper'}`}>
        <div className="mb-3 text-3xl">✅</div>
        <p className="font-display text-[1.2rem] font-semibold">Message sent!</p>
        <p className={`mt-2 text-[14px] ${light ? 'text-ink/65' : 'text-paper/65'}`}>We will get back to you within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {([
        ['Name', 'text', 'name', 'name'],
        ['Email Address', 'email', 'email', 'email'],
        ['Phone Number', 'tel', 'tel', 'tel'],
      ] as [string, string, string, string][]).map(([l, t, a, n]) => (
        <div key={l}>
          <label className={labelCls} htmlFor={`${uid}-${a}`}>{l}</label>
          <input id={`${uid}-${a}`} name={n} type={t} autoComplete={a} required placeholder={l} className={field} />
        </div>
      ))}
      <div>
        <p className={`mb-2 block text-[13px] font-semibold ${light ? 'text-ink/70' : 'text-paper/70'}`}>Choose Service</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICE_OPTIONS.map((s) => {
            const checked = services.includes(s)
            return (
              <label key={s} className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition select-none ${checked ? 'bg-ember text-white' : light ? 'bg-white border border-ink/15 text-ink hover:border-ember' : 'bg-paper/10 text-paper hover:bg-paper/20'}`}>
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleService(s)} />
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? 'border-white bg-white' : light ? 'border-ink/30' : 'border-paper/40'}`}>
                  {checked && <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke={light ? '#0141e1' : '#fff'} strokeWidth="2.2" strokeLinecap="round"><path d="m2 6 3 3 5-5" /></svg>}
                </span>
                {s}
              </label>
            )
          })}
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor={`${uid}-msg`}>Message</label>
        <textarea id={`${uid}-msg`} name="message" required rows={4} placeholder="How can we help you?" className={`${field} resize-none`} />
      </div>
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-[13.5px] text-red-600">{error}</p>}
      <div className="mt-2">
        <Button type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send Message'}</Button>
      </div>
    </form>
  )
}

const ico = (d: ReactNode) => (
  <svg viewBox="0 0 32 32" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden>
    {d}
  </svg>
)
export const ICONS: Record<string, ReactNode> = {
  data: ico(<><ellipse cx="16" cy="8" rx="9" ry="3.5" /><path d="M7 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8M7 16v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-8" /></>),
  marketing: ico(<><circle cx="14" cy="14" r="8" /><path d="m20 20 7 7M10 16l3-3 2 2 3-4" /></>),
  email: ico(<><rect x="3" y="7" width="26" height="18" /><path d="m4 9 12 9 12-9" /></>),
  relation: ico(<><circle cx="11" cy="12" r="4" /><circle cx="22" cy="12" r="4" /><path d="M3 26c0-4 3.5-7 8-7 1.5 0 3 .4 4 1M17 26c0-4 2.5-7 6-7s6 3 6 7" /></>),
  wp: ico(<><rect x="3" y="5" width="26" height="22" /><path d="M3 11h26M9 17l-2 3 2 3M23 17l2 3-2 3M17 16l-2 8" /></>),
  va: ico(<><path d="M6 18v-3a10 10 0 0 1 20 0v3" /><rect x="4" y="17" width="5" height="8" /><rect x="23" y="17" width="5" height="8" /><path d="M26 25c0 2-3 3-7 3" /></>),
  shield: ico(<><path d="M16 3 5 7v8c0 7 5 11 11 14 6-3 11-7 11-14V7L16 3Z" /><path d="m11 16 4 4 6-8" /></>),
  growth: ico(<><path d="M4 27h24M6 21l6-6 5 4 9-11" /><path d="M20 8h6v6" /></>),
  team: ico(<><circle cx="16" cy="10" r="4" /><path d="M7 27c0-5 4-9 9-9s9 4 9 9" /></>),
}
