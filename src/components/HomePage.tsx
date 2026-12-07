
import { Link } from '@tanstack/react-router'
import { faqs, reasons, services, site, telHref } from '../data/site'
import { Icon } from './Icon'
import { CallButton, Footer, Header, MobileCallBar, img } from './SiteChrome'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />

      <div className="flex justify-center bg-white py-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالای صفحه"
          className="inline-flex items-center gap-2 rounded-full bg-[#d00000] px-7 py-3 font-bold text-white shadow-lg transition hover:bg-[#b30000]"
        >
          <span className="text-xl">↑</span>
          بازگشت به بالای صفحه
        </button>
      </div>
    </>
  )
}

function Hero() {
  return (
    <section id="home" className="pattern-girih relative overflow-hidden bg-white text-black">
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#d00000]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="eyebrow !text-[#d00000]">{site.name}</p>
          <h1 className="mt-4 text-4xl font-black leading-[1.35] text-[#d00000] sm:text-5xl lg:text-[3.4rem]">
            تعمیر و نگهداری تأسیسات ساختمان
            <span className="mt-2 block text-[#d00000]">در شهر قدس</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-black">
            سیستم‌های گرمایش، سرمایش، آب و گاز خانه و محل کارتان را با دقت
            عیب‌یابی می‌کنیم و با قیمتی منصفانه تعمیر می‌کنیم.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d00000] px-7 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-[#b30000]" />
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d00000] px-6 py-4 font-semibold text-[#d00000] transition hover:bg-[#d00000]/5">
              مشاهده خدمات
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#d00000]/30" />
          <img
            src={img('hero.png', 720)}
            srcSet={`${img('hero.png', 420)} 420w, ${img('hero.png', 720)} 720w, ${img('hero.png', 960)} 960w`}
            sizes="(min-width: 1024px) 40vw, 90vw"
            alt="تکنسین خدمات فنی مهدی در حال تعمیر پکیج دیواری"
            width={928}
            height={1152}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-[1.6rem] object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-white py-20 text-black sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img
            src="/img/services/about.jpg"
            alt="کارگاه خدمات فنی مهدی"
            width={1200}
            height={896}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
        <div className="order-1 lg:order-2">
          <span className="eyebrow !text-[#d00000]">درباره ما</span>
          <h2 className="section-title mt-3 !text-[#d00000]">
            کار فنی مطمئن، از عیب‌یابی تا تحویل
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-black">
            <p>
              {site.name} در زمینه تعمیر و نگهداری تأسیسات خانگی و ساختمانی
              فعالیت می‌کند. هدف ما ساده است: وقتی یکی از وسایل گرمایشی،
              سرمایشی یا گازسوز خانه از کار افتاد، کسی را داشته باشید که با
              خیال راحت به او اعتماد کنید.
            </p>
            <p>
              برای ما کار خوب یعنی تعمیری که دوام داشته باشد؛ و ایمنی خانواده
              شما بر هر چیز دیگری مقدم است.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-white py-20 text-black sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow !text-[#d00000]">خدمات ما</span>
          <h2 className="section-title mt-3 !text-[#d00000]">
            از گرمایش و سرمایش تا آب و گاز
          </h2>
          <p className="mt-4 text-lg leading-8 text-black">
            برای دیدن جزئیات هر خدمت، روی آن بزنید.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} className={i === 0 ? 'lg:col-span-2' : ''}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col rounded-3xl border border-[#d00000]/20 bg-white p-7 text-black transition hover:-translate-y-1 hover:border-[#d00000] hover:shadow-xl"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#d00000] text-white">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-[#d00000]">
                  {s.name}
                </h3>
                <img
                  src={`/img/services/${s.slug}.jpg`}
                  alt={s.name}
                  loading="lazy"
                  className="mt-5 aspect-video w-full rounded-2xl object-cover"
                />
                <p className="mt-3 flex-1 leading-7 text-black">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#d00000]">
                  جزئیات خدمت
                  <span aria-hidden="true" className="transition group-hover:-translate-x-1">
                    ←
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-[#d00000]/50 bg-white p-7 text-center">
            <p className="text-lg font-bold text-black">
              خدمت مورد نظرتان را پیدا نکردید؟
            </p>
            <p className="mt-2 text-black">
              تماس بگیرید تا راهنمایی‌تان کنیم.
            </p>
            <a
              href={telHref}
              className="mx-auto mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#d00000] px-6 py-3 font-bold text-white transition hover:bg-[#b30000]"
            >
              <Icon name="phone" className="h-5 w-5" />
              تماس بگیرید
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section id="why" className="pattern-girih bg-white py-20 text-black sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow !text-[#d00000]">چرا ما؟</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-snug text-[#d00000] sm:text-4xl">
              اعتمادی که با کار درست به دست می‌آید
            </h2>
            <p className="mt-5 text-lg leading-8 text-black">
              تعمیرکار خوب مشکل را درست تشخیص می‌دهد و کار را طوری انجام
              می‌دهد که خرابی دوباره تکرار نشود.
            </p>
            <CallButton
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#d00000] px-6 py-3 font-bold text-white transition hover:bg-[#b30000]"
              label="مشاوره تلفنی"
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                className="rounded-3xl border border-[#d00000]/20 bg-white p-6"
              >
                <span className="text-sm font-black text-[#d00000]">
                  {new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(i + 1)}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#d00000]">
                  {r.title}
                </h3>
                <p className="mt-2 leading-7 text-black">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="bg-white py-20 text-black sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="eyebrow !text-[#d00000]">سوالات متداول</span>
          <h2 className="section-title mt-3 !text-[#d00000]">
            پاسخ پرسش‌های رایج شما
          </h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-2xl border border-[#d00000]/20 bg-white p-5 shadow-sm open:border-[#d00000]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-black">
                <h3 className="text-base text-black sm:text-lg">{f.q}</h3>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#d00000] text-white transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-8 text-black">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`
  const neshanUrl = `https://neshan.org/maps/search/${encodeURIComponent(site.mapQuery)}`

  return (
    <section id="contact" className="bg-white py-20 text-black sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pattern-girih overflow-hidden rounded-[2rem] border border-[#d00000]/20 bg-white shadow-2xl">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow !text-[#d00000]">تماس با ما</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-snug text-[#d00000] sm:text-4xl">
                برای تعمیر و سرویس، همین حالا تماس بگیرید
              </h2>
              <p className="mt-5 text-lg leading-8 text-black">
                ثبت درخواست فقط از طریق تماس تلفنی انجام می‌شود. نوع دستگاه و
                مشکل را بگویید تا زمان مراجعه را با شما هماهنگ کنیم.
              </p>
              <a
                href={telHref}
                className="mt-8 flex items-center gap-4 rounded-3xl bg-[#d00000] p-5 text-white transition hover:bg-[#b30000] sm:inline-flex sm:px-8"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#d00000]">
                  <Icon name="phone" className="h-7 w-7" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    تماس مستقیم
                  </span>
                  <span
                    dir="ltr"
                    className="block text-2xl font-black tabular-nums sm:text-3xl"
                  >
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>
            </div>
            <ul className="space-y-4 self-center">
              <li className="flex gap-4 rounded-2xl border border-[#d00000]/20 bg-white p-5">
                <Icon name="pin" className="h-6 w-6 shrink-0 text-[#d00000]" />
                <div>
                  <h3 className="font-bold text-[#d00000]">آدرس</h3>
                  <address className="mt-1 not-italic leading-7 text-black">
                    {site.address}
                  </address>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm">
                    <a
                      href={neshanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#d00000]/40 px-3 py-1 text-[#d00000] hover:bg-[#d00000]/5"
                    >
                      مسیریابی با نشان
                    </a>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#d00000]/40 px-3 py-1 text-[#d00000] hover:bg-[#d00000]/5"
                    >
                      گوگل‌مپ
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-[#d00000]/20 bg-white p-5">
                <Icon name="clock" className="h-6 w-6 shrink-0 text-[#d00000]" />
                <div>
                  <h3 className="font-bold text-[#d00000]">ساعات کاری</h3>
                  <p className="mt-1 text-black">{site.hours}</p>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-[#d00000]/20 bg-white p-5">
                <Icon name="star" className="h-6 w-6 shrink-0 text-[#d00000]" />
                <div>
                  <h3 className="font-bold text-[#d00000]">محدوده خدمات</h3>
                  <p className="mt-1 text-black">
                    سراسر شهر قدس و مناطق اطراف
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
                  }
