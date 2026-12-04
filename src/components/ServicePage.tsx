import { Link } from '@tanstack/react-router'
import { services, site, telHref, type Service } from '../data/site'
import { Icon } from './Icon'
import { CallButton, Footer, Header, MobileCallBar } from './SiteChrome'

export function ServicePage({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug)
  return (
    <>
      <Header />
      <main>
        <section className="pattern-girih bg-navy-900 text-white">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <nav aria-label="مسیر صفحه" className="text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-gold-300">
                    خانه
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="hover:text-gold-300">
                    خدمات
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-gold-300">{service.name}</li>
              </ol>
            </nav>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold-500 text-navy-950">
                <Icon name={service.icon} className="h-9 w-9" />
              </span>
              <h1 className="text-3xl font-black leading-snug sm:text-5xl sm:leading-tight">
                {service.name}
              </h1>
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              {service.short}
            </p>
            <CallButton
              className="btn-gold mt-8 text-lg !px-7 !py-4"
              label="تماس برای هماهنگی"
            />
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="space-y-5 text-lg leading-9 text-navy-800/85">
                {service.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h2 className="mt-12 text-2xl font-extrabold">
                کارهایی که انجام می‌دهیم
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.tasks.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 rounded-2xl border border-navy-900/10 bg-white p-4"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span className="font-medium leading-7">{t}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 text-2xl font-extrabold">
                چه زمانی باید تماس بگیرید؟
              </h2>
              <ul className="mt-6 space-y-2 text-navy-800/80">
                {service.problems.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl bg-navy-900 p-7 text-white shadow-xl">
                <h2 className="text-xl font-extrabold text-gold-300">
                  هماهنگی تلفنی
                </h2>
                <p className="mt-3 leading-7 text-white/70">
                  مشکل دستگاه را تلفنی بگویید تا زمان مراجعه را هماهنگ کنیم.
                </p>
                <a
                  href={telHref}
                  dir="ltr"
                  className="mt-5 block rounded-2xl bg-gold-500 py-4 text-center text-2xl font-black text-navy-950 hover:bg-gold-400"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold">سایر خدمات</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="flex items-center gap-3 rounded-2xl border border-navy-900/10 bg-cream p-4 font-bold transition hover:border-gold-400"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-400">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCallBar />
    </>
  )
}
