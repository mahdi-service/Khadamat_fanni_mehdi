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
        <section className="pattern-girih bg-white text-black">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <nav aria-label="مسیر صفحه" className="text-sm text-black/70">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="text-[#d00000] hover:underline">
                    خانه
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="text-[#d00000] hover:underline">
                    خدمات
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-bold text-[#d00000]">{service.name}</li>
              </ol>
            </nav>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#d00000] text-white">
                <Icon name={service.icon} className="h-9 w-9" />
              </span>
              <h1 className="text-3xl font-black leading-snug text-[#d00000] sm:text-5xl sm:leading-tight">
                {service.name}
              </h1>
            </div>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-black">
              {service.short}
            </p>

            <CallButton
              className="mt-8 rounded-full bg-[#d00000] px-7 py-4 text-lg font-bold text-white transition hover:bg-[#b30000]"
              label="تماس برای هماهنگی"
            />
          </div>
        </section>

        <section className="bg-white py-16 text-black sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <div className="space-y-5 text-lg leading-9 text-black">
                {service.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h2 className="mt-12 text-2xl font-extrabold text-[#d00000]">
                کارهایی که انجام می‌دهیم
              </h2>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.tasks.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 rounded-2xl border border-[#d00000]/20 bg-white p-4"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#d00000] text-white">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span className="font-medium leading-7 text-black">{t}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 text-2xl font-extrabold text-[#d00000]">
                چه زمانی باید تماس بگیرید؟
              </h2>

              <ul className="mt-6 space-y-2 text-black">
                {service.problems.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#d00000]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-[#d00000]/20 bg-white p-7 text-black shadow-xl">
                <h2 className="text-xl font-extrabold text-[#d00000]">
                  هماهنگی تلفنی
                </h2>
                <p className="mt-3 leading-7 text-black">
                  مشکل دستگاه را تلفنی بگویید تا زمان مراجعه را هماهنگ کنیم.
                </p>
                <a
                  href={telHref}
                  dir="ltr"
                  className="mt-5 block rounded-2xl bg-[#d00000] py-4 text-center text-2xl font-black text-white transition hover:bg-[#b30000]"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-white py-16 text-black">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-[#d00000]">
              سایر خدمات
            </h2>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="flex items-center gap-3 rounded-2xl border border-[#d00000]/20 bg-white p-4 font-bold text-black transition hover:border-[#d00000] hover:shadow-md"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#d00000] text-white">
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
