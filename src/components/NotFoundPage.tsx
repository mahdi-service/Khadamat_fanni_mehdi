import { Link } from '@tanstack/react-router'
import { site, telHref } from '../data/site'
import { Footer, Header, MobileCallBar } from './SiteChrome'

export function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-6xl font-black text-gold-500">۴۰۴</p>
        <h1 className="mt-4 text-3xl font-extrabold">صفحه مورد نظر پیدا نشد</h1>
        <p className="mt-4 text-lg text-navy-800/70">
          ممکن است آدرس اشتباه وارد شده باشد. برای راهنمایی با ما تماس بگیرید.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-gold">
            بازگشت به صفحه اصلی
          </Link>
          <a href={telHref} dir="ltr" className="inline-flex items-center justify-center rounded-full border border-navy-900/20 px-6 py-3 font-bold">
            {site.phoneDisplay}
          </a>
        </div>
      </main>
      <Footer />
      <MobileCallBar />
    </>
  )
}
