import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { navLinks, services, site, telHref } from '../data/site'
import { Icon } from './Icon'

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 shadow-md">
        <Icon name="flame" className="h-6 w-6" />
      </span>
      <span className="leading-tight">
        <span
          className={`block text-lg font-extrabold ${light ? 'text-white' : 'text-navy-900'}`}
        >
          {site.name}
        </span>
        <span className="block text-[11px] font-medium text-gold-400">
          خدمات فنی و تأسیسات
        </span>
      </span>
    </span>
  )
}

export function CallButton({
  className = 'btn-gold',
  label = 'تماس بگیرید',
  withNumber = false,
}: {
  className?: string
  label?: string
  withNumber?: boolean
}) {
  return (
    <a href={telHref} className={className} aria-label={`تماس با ${site.name}`}>
      <Icon name="phone" className="h-5 w-5" />
      <span>{label}</span>
      {withNumber && (
        <span dir="ltr" className="font-bold tabular-nums">
          {site.phoneDisplay}
        </span>
      )}
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" aria-label={`${site.name} - صفحه اصلی`}>
          <Logo />
        </Link>
        <nav aria-label="منوی اصلی" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm font-medium text-white/80">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-gold-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="btn-gold hidden !px-5 !py-2.5 text-sm sm:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span dir="ltr" className="tabular-nums">
              {site.phoneDisplay}
            </span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="منوی موبایل" className="border-t border-white/10 bg-navy-900 lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-medium text-white/90 hover:bg-white/5 hover:text-gold-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/30 bg-navy-950/95 p-3 backdrop-blur sm:hidden">
      <CallButton className="btn-gold w-full !py-3.5 text-base" label="تماس فوری" withNumber />
    </div>
  )
}

export function Footer() {
  return (
    <footer className="pattern-girih bg-navy-950 pb-24 text-white/70 sm:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-7">
            تعمیر، نصب و سرویس تأسیسات خانه و محل کار؛ با عیب‌یابی دقیق،
            قیمت شفاف و کاری تمیز.
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-gold-300">خدمات ما</h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="hover:text-gold-300"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-gold-300">اطلاعات تماس</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <Icon name="phone" className="h-5 w-5 shrink-0 text-gold-400" />
              <a href={telHref} dir="ltr" className="font-bold text-white hover:text-gold-300">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Icon name="pin" className="h-5 w-5 shrink-0 text-gold-400" />
              <address className="not-italic">{site.address}</address>
            </li>
            <li className="flex gap-2">
              <Icon name="clock" className="h-5 w-5 shrink-0 text-gold-400" />
              <span>ساعات کاری: {site.hours}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())} {site.name} — همه حقوق محفوظ است.
      </div>
    </footer>
  )
}

export function img(file: string, w: number) {
  return `/.netlify/images?url=/img/${file}&w=${w}&fm=webp&q=78`
}
