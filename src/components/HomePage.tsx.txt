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
    </>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="pattern-girih relative overflow-hidden bg-navy-900 text-white"
    >
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="eyebrow !text-gold-400">{site.name}</p>
          <h1 className="mt-4 text-4xl font-black leading-[1.35] sm:text-5xl lg:text-[3.4rem]">
            تعمیر و نگهداری تأسیسات ساختمان
            <span className="mt-2 block bg-gradient-to-l from-gold-300 to-gold-500 bg-clip-text text-transparent">
              در شهر قدس
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
            سیستم‌های گرمایش، سرمایش، آب و گاز خانه و محل کارتان را با دقت
            عیب‌یابی می‌کنیم و با قیمتی منصفانه تعمیر می‌کنیم.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton className="btn-gold text-lg !px-7 !py-4" />
            <a href="#services" className="btn-outline !py-4">
              مشاهده خدمات
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold-400/30" />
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
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img
            src={img('about.png', 800)}
            srcSet={`${img('about.png', 480)} 480w, ${img('about.png', 800)} 800w, ${img('about.png', 1100)} 1100w`}
            sizes="(min-width: 1024px) 45vw, 92vw"
            alt="کارگاه خدمات فنی مهدی با ابزار و قطعات تعمیر"
            width={1200}
            height={896}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
        <div className="order-1 lg:order-2">
          <span className="eyebrow">درباره ما</span>
          <h2 className="section-title mt-3">
            کار فنی مطمئن، از عیب‌یابی تا تحویل
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-navy-800/80">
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
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">خدمات ما</span>
          <h2 className="section-title mt-3">
            از گرمایش و سرمایش تا آب و گاز
          </h2>
          <p className="mt-4 text-lg leading-8 text-navy-800/70">
            برای دیدن جزئیات هر خدمت، روی آن بزنید.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} className={i === 0 ? 'lg:col-span-2' : ''}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className={`group flex h-full flex-col rounded-3xl border p-7 transition hover:-translate-y-1 hover:shadow-xl ${
                  i === 0
                    ? 'pattern-girih border-navy-800 bg-navy-900 text-white'
                    : 'border-navy-900/10 bg-cream hover:border-gold-400'
                }`}
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-2xl ${
                    i === 0
                      ? 'bg-gold-500 text-navy-950'
                      : 'bg-navy-900 text-gold-400'
                  }`}
                >
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{s.name}</h3>
                <p
                  className={`mt-3 flex-1 leading-7 ${i === 0 ? 'text-white/75' : 'text-navy-800/70'}`}
                >
                  {s.short}
                </p>
                <span
                  className={`mt-5 inline-flex items-center gap-1 text-sm font-bold ${i === 0 ? 'text-gold-300' : 'text-gold-600'}`}
                >
                  جزئیات خدمت
                  <span aria-hidden="true" className="transition group-hover:-translate-x-1">
                    ←
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-gold-500/50 p-7 text-center">
            <p className="text-lg font-bold">
              خدمت مورد نظرتان را پیدا نکردید؟
            </p>
            <p className="mt-2 text-navy-800/70">
              تماس بگیرید تا راهنمایی‌تان کنیم.
            </p>
            <a href={telHref} className="btn-gold mx-auto mt-5">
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
    <section
      id="why"
      className="pattern-girih bg-navy-900 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow !text-gold-400">چرا ما؟</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-snug sm:text-4xl">
              اعتمادی که با کار درست به دست می‌آید
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/70">
              تعمیرکار خوب مشکل را درست تشخیص می‌دهد و کار را طوری انجام
              می‌دهد که خرابی دوباره تکرار نشود.
            </p>
            <CallButton className="btn-gold mt-8" label="مشاوره تلفنی" />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="text-sm font-black text-gold-500">
                  {new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(i + 1)}
                </span>
                <h3 className="mt-2 text-lg font-bold text-gold-300">
                  {r.title}
                </h3>
                <p className="mt-2 leading-7 text-white/70">{r.text}</p>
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
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="eyebrow">سوالات متداول</span>
          <h2 className="section-title mt-3">پاسخ پرسش‌های رایج شما</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm open:border-gold-400"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                <h3 className="text-base sm:text-lg">{f.q}</h3>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-8 text-navy-800/75">{f.a}</p>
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
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pattern-girih overflow-hidden rounded-[2rem] bg-navy-900 text-white shadow-2xl">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow !text-gold-400">تماس با ما</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-snug sm:text-4xl">
                برای تعمیر و سرویس، همین حالا تماس بگیرید
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/70">
                ثبت درخواست فقط از طریق تماس تلفنی انجام می‌شود. نوع دستگاه و
                مشکل را بگویید تا زمان مراجعه را با شما هماهنگ کنیم.
              </p>
              <a
                href={telHref}
                className="mt-8 flex items-center gap-4 rounded-3xl bg-gold-500 p-5 text-navy-950 transition hover:bg-gold-400 sm:inline-flex sm:px-8"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-950 text-gold-400">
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
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon name="pin" className="h-6 w-6 shrink-0 text-gold-400" />
                <div>
                  <h3 className="font-bold text-gold-300">آدرس</h3>
                  <address className="mt-1 not-italic leading-7 text-white/80">
                    {site.address}
                  </address>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm">
                    <a
                      href={neshanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold-400/40 px-3 py-1 text-gold-300 hover:bg-gold-500/10"
                    >
                      مسیریابی با نشان
                    </a>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold-400/40 px-3 py-1 text-gold-300 hover:bg-gold-500/10"
                    >
                      گوگل‌مپ
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon name="clock" className="h-6 w-6 shrink-0 text-gold-400" />
                <div>
                  <h3 className="font-bold text-gold-300">ساعات کاری</h3>
                  <p className="mt-1 text-white/80">{site.hours}</p>
                </div>
              </li>
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon name="star" className="h-6 w-6 shrink-0 text-gold-400" />
                <div>
                  <h3 className="font-bold text-gold-300">محدوده خدمات</h3>
                  <p className="mt-1 text-white/80">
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
