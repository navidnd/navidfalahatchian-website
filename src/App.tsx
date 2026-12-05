import { useEffect, useState } from "react"

type IconName = "arrow" | "download" | "mail" | "linkedin" | "chart" | "target" | "layers" | "code"

function Icon({ name, size = 20 }: { name: IconName size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m0 0 5-5m-5 5-5-5" />
        <path d="M5 20h14" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    linkedin: (
      <>
        <path d="M6 9v10M6 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V9m6 10V5m6 14v-7m4 7H2" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m15 9 5-5" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-4 3 4 3m8-6 4 3-4 3m-2-9-4 12" />
      </>
    ),
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const experiences = [
  {
    years: "۱۴۰۵",
    role: "مدیر مارکتینگ دیجیتال نرم‌افزار سفارو",
    company: "نرم‌افزار مدیریت رستوران سفارو",
    text: "طراحی و اجرای پروژه مارکتینگ دیجیتال نرم‌افزار سفارو؛ آماده‌سازی و استقرار زیرساخت فنی و اجرایی محصول، همراه با تدوین استراتژی‌های مارکتینگ و برنامه‌ی مارکتینگ پلن اجرایی.",
    result: "لانچ و معرفی نرم‌افزار سفارو",
    tags: ["Product Launch", "Digital Strategy", "Infrastructure"],
  },
  {
    years: "۱۴۰۴ — ۱۴۰۵",
    role: "پرفورمنس مارکتینگ و تحلیل داده",
    company: "گروه هتل‌های ایوان",
    text: "هدایت فعالیت‌های بازاریابی دیجیتال با تمرکز بر توسعه فروش، بهینه‌سازی کمپین‌ها و استقرار زیرساخت‌های تحلیل داده.",
    result: "۳۵۰٪ رشد ترافیک ارگانیک",
    tags: ["Performance", "SEO", "Analytics"],
  },
  {
    years: "۱۴۰۰ — ۱۴۰۴",
    role: "سرپرست دیجیتال مارکتینگ",
    company: "راهکار نوین سیاق",
    text: "طراحی و اجرای تبلیغات آنلاین، جذب مشتری و بهینه‌سازی عملکرد کمپین‌ها بر پایه شاخص‌های CPA، CPC و ROAS.",
    result: "۶۵٪ بهبود نرخ تبدیل",
    tags: ["Google Ads", "CRO", "Strategy"],
  },
  {
    years: "۱۴۰۱ — ۱۴۰۴",
    role: "سرپرست دیجیتال مارکتینگ",
    company: "شرکت نرم‌افزاری قیاس",
    text: "تدوین استراتژی، اجرای کمپین‌های جذب لید و همکاری در بازطراحی تجربه کاربری برای توسعه کانال‌های دیجیتال.",
    result: "۱۵۰٪ رشد فروش دیجیتال",
    tags: ["Lead Gen", "UX", "Growth"],
  },
  {
    years: "۱۴۰۳ — ۱۴۰۵",
    role: "بنیان‌گذار و طراح تجربه دیجیتال",
    company: "IGUANT",
    text: "طراحی وب‌سایت‌های برندمحور، هویت دیجیتال و تجربه‌های آنلاین مؤثر با تمرکز بر UX و بهینه‌سازی نرخ تبدیل.",
    result: "استراتژی تا اجرای نهایی",
    tags: ["Branding", "UI/UX", "Digital"],
  },
]

const expertise = [
  {
    icon: "chart" as IconName,
    num: "01",
    title: "تحلیل داده",
    en: "Marketing Analytics",
    text: "تبدیل رفتار کاربران و داده‌های کمپین به تصمیم‌های روشن، قابل سنجش و سودآور.",
  },
  {
    icon: "target" as IconName,
    num: "02",
    title: "بازاریابی عملکردی",
    en: "Performance Marketing",
    text: "طراحی کمپین‌هایی که با KPI دقیق، جذب لید و بازگشت سرمایه را در مرکز قرار می‌دهند.",
  },
  {
    icon: "layers" as IconName,
    num: "03",
    title: "استراتژی دیجیتال",
    en: "Digital Strategy",
    text: "ساخت مسیر یکپارچه از شناخت بازار و مشتری تا انتخاب کانال و توسعه‌ی رشد.",
  },
  {
    icon: "code" as IconName,
    num: "04",
    title: "تجربه و بهینه‌سازی",
    en: "UX & CRO",
    text: "بهبود لندینگ‌پیج و سفر کاربر برای کم‌کردن اصطکاک و افزایش نرخ تبدیل.",
  },
]

function App() {
  const [activeExperience, setActiveExperience] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.14 },
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div
      className="site-shell"
      dir="rtl"
      itemScope
      itemType="https://schema.org/Person"
    >
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <a
          className="brand"
          href="#top"
          aria-label="صفحه اصلی نوید"
          itemProp="url"
        >
          <span className="brand-mark">ن</span>
          <span itemProp="name">نوید فلاحت‌چیان</span>
        </a>

        <nav
          className={`nav ${menuOpen ? "nav--open" : ""}`}
          aria-label="ناوبری اصلی"
        >
          <a href="#about" onClick={closeMenu}>
            درباره من
          </a>
          <a href="#expertise" onClick={closeMenu}>
            تخصص‌ها
          </a>
          <a href="#experience" onClick={closeMenu}>
            تجربه‌ها
          </a>
          <a href="#contact" onClick={closeMenu}>
            تماس
          </a>
        </nav>

        <a
          className="header-cta"
          href="/assets/navid-falahatchian-cv.pdf"
          download
        >
          دریافت رزومه <Icon name="download" size={17} />
        </a>

        <button
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="نمایش منو"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span /> متخصص پرفورمنس مارکتینگ و تحلیل داده
            </div>
            <h1>
              رشد، وقتی معنا دارد که <em>قابل اندازه‌گیری</em> باشد.
            </h1>
            <p>
              من نویدم؛ استراتژی، داده و تجربه کاربری را کنار هم می‌گذارم تا مسیر
              رشد کسب‌وکارها از یک ایده، به نتیجه‌ای واقعی تبدیل شود.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#experience">
                مشاهده تجربه‌ها <Icon name="arrow" size={18} />
              </a>
              <a className="text-link" href="#contact">
                شروع یک گفتگو <span>↙</span>
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="image-frame">
              <img
                src="/assets/navid-falahatchian-formal.jpg"
                alt="نوید فلاحت‌چیان، متخصص بازاریابی دیجیتال"
                itemProp="image"
              />
              <div className="image-caption">
                <span>تهران، ایران</span>
                <span className="availability">
                  <i /> آماده همکاری
                </span>
              </div>
            </div>
            <div className="orbit-label">
              <span>استراتژی</span>
              <span>داده</span>
              <span>رشد</span>
            </div>
          </div>

          <div className="hero-stats reveal">
            <div>
              <strong>+۱۰</strong>
              <span>سال تجربه حرفه‌ای</span>
            </div>
            <div>
              <strong>۳۵۰٪</strong>
              <span>رشد ترافیک ارگانیک</span>
            </div>
            <div>
              <strong>+۴×</strong>
              <span>بازگشت سرمایه بازاریابی</span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...Array(4)].flatMap((_, group) =>
              [
                "Performance Marketing",
                "Google Ads",
                "Marketing Analytics",
                "CRO",
                "Technical SEO",
                "UI / UX",
              ].map((item, index) => (
                <span key={`${group}-${index}`}>
                  {item}
                  <i />
                </span>
              )),
            )}
          </div>
        </div>

        <section id="about" className="about section">
          <div className="section-intro reveal">
            <span className="section-index">۰۱</span>
            <p className="section-kicker">درباره من</p>
          </div>
          <div className="about-grid">
            <h2 className="reveal">
              میان داده‌های پیچیده،
              <br />
              <span>مسیر ساده‌ی رشد</span> را پیدا می‌کنم.
            </h2>
            <div className="about-copy reveal">
              <p>
                بیش از یک دهه است که در تقاطع بازاریابی، تکنولوژی و طراحی فعالیت
                می‌کنم؛ از صنعت نرم‌افزار و گردشگری تا خودرو و هتلداری.
              </p>
              <p>
                رویکرد من فقط اجرای کمپین نیست. مسئله را از زاویه کسب‌وکار
                می‌بینم، داده را تحلیل می‌کنم و تجربه‌ای می‌سازم که هم برای کاربر
                روان باشد و هم برای برند سودآور.
              </p>
              <a
                className="inline-link"
                href="/assets/navid-falahatchian-cv.pdf"
                target="_blank"
                rel="noreferrer"
              >
                داستان کامل حرفه‌ای من <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
          <div className="principles reveal">
            <span>تحلیل‌گر و حل‌کننده مسئله</span>
            <span>خلاق و نوآور در بازاریابی</span>
            <span>دقیق و متعهد به اجرا</span>
            <span>یادگیرنده و نتیجه‌محور</span>
          </div>
        </section>

        <section id="expertise" className="expertise section section--navy">
          <div className="section-intro reveal">
            <span className="section-index">۰۲</span>
            <p className="section-kicker">حوزه‌های تخصصی</p>
          </div>
          <div className="expertise-heading reveal">
            <h2>
              از عدد تا <span>اثر.</span>
            </h2>
            <p>ترکیبی از مهارت‌های تحلیلی، خلاق و فنی برای ساختن رشد پایدار.</p>
          </div>
          <div className="expertise-grid">
            {expertise.map((item) => (
              <article className="expertise-card reveal" key={item.num}>
                <div className="card-top">
                  <Icon name={item.icon} size={27} />
                  <span>{item.num}</span>
                </div>
                <div>
                  <p className="card-en">{item.en}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="card-arrow">↙</span>
              </article>
            ))}
          </div>
          <div className="tools reveal">
            <span>Google Analytics 4</span>
            <span>Google Tag Manager</span>
            <span>Metabase</span>
            <span>Google Ads</span>
            <span>Matomo</span>
            <span>Krayin CRM</span>
            <span>WordPress</span>
          </div>
        </section>

        <section id="experience" className="experience section">
          <div className="section-intro reveal">
            <span className="section-index">۰۳</span>
            <p className="section-kicker">تجربه‌های منتخب</p>
          </div>
          <div className="experience-heading reveal">
            <h2>
              یک دهه تجربه؛
              <br />
              <span>یک مسیر رو به جلو.</span>
            </h2>
            <p>برای دیدن جزئیات، هر تجربه را انتخاب کنید.</p>
          </div>
          <div className="experience-layout reveal">
            <div
              className="experience-tabs"
              role="tablist"
              aria-label="سوابق کاری"
            >
              {experiences.map((item, index) => (
                <button
                  key={item.company}
                  className={activeExperience === index ? "active" : ""}
                  onClick={() => setActiveExperience(index)}
                  role="tab"
                  aria-selected={activeExperience === index}
                >
                  <span>{item.years}</span>
                  <strong>{item.company}</strong>
                  <i />
                </button>
              ))}
            </div>
            <article className="experience-panel" key={activeExperience}>
              <div className="panel-meta">
                <span>{experiences[activeExperience].years}</span>
                <span>تهران، ایران</span>
              </div>
              <h3>{experiences[activeExperience].role}</h3>
              <h4>{experiences[activeExperience].company}</h4>
              <p>{experiences[activeExperience].text}</p>
              <div className="panel-result">
                <span>نتیجه شاخص</span>
                <strong>{experiences[activeExperience].result}</strong>
              </div>
              <div className="tags">
                {experiences[activeExperience].tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="quote-section">
          <div className="quote-image reveal">
            <img
              src="/assets/navid-falahatchian-portrait.png"
              alt="پرتره‌ای از نوید فلاحت‌چیان"
            />
          </div>
          <div className="quote-copy reveal">
            <span className="quote-mark">“</span>
            <blockquote>
              برای من، بازاریابی خوب فقط دیده‌شدن نیست؛ ساختن تجربه‌ای است که به
              تصمیم درست منتهی شود.
            </blockquote>
            <div>
              <strong itemProp="name">نوید فلاحت‌چیان</strong>
              <span>Performance Marketing & Analytics Specialist</span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="contact-orbit" aria-hidden="true">
            <span>LET’S WORK TOGETHER · LET’S WORK TOGETHER · </span>
          </div>
          <div className="contact-content reveal">
            <p className="section-kicker">قدم بعدی</p>
            <h2>
              بیایید یک نتیجه‌ی
              <br />
              <span>قابل اندازه‌گیری</span> بسازیم.
            </h2>
            <p>
              برای همکاری، مشاوره یا یک گفت‌وگوی حرفه‌ای، از همین‌جا شروع کنیم.
            </p>
            <a
              className="contact-email"
              href="mailto:Navid.falahatchian@gmail.com"
              itemProp="email"
            >
              <span>
                <Icon name="mail" size={22} /> Navid.falahatchian@gmail.com
              </span>
              <Icon name="arrow" size={24} />
            </a>
          </div>
          <footer>
            <span>© ۱۴۰۵ — نوید فلاحت‌چیان</span>
            <div>
              <a
                href="https://linkedin.com/in/Navid-falahatchian"
                target="_blank"
                rel="noreferrer"
                itemProp="sameAs"
              >
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
              <a
                href="https://behance.net/Navidfalahatchian"
                target="_blank"
                rel="noreferrer"
                itemProp="sameAs"
              >
                Behance
              </a>
            </div>
            <a href="#top">بازگشت به بالا ↑</a>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
