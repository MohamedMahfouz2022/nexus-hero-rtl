type Pillar = {
  title: string;
  body: string;
  tags: string[];
  accent: string;
  icon: React.ReactNode;
};

const IconWeb = (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
    <path d="M9.5 8.5 5 12l4.5 3.5M14.5 8.5 19 12l-4.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconGame = (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
    <path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.4l-.5 2.6A2.6 2.6 0 0 1 15.9 17l-1.2-1.4H9.3L8.1 17a2.6 2.6 0 0 1-4.5-1l-.5-2.6A4.5 4.5 0 0 1 7.5 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M8 11.2v2.2M6.9 12.3h2.2M15.6 11.8h.01M17.3 13.2h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const IconAI = (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
    <rect x="7" y="7" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const pillars: Pillar[] = [
  {
    title: "تطوير الويب والتطبيقات",
    body: "واجهات Next.js سريعة، وتطبيقات ويب تقدمية تُثبَّت على الشاشة الرئيسية وتعمل بدون إنترنت.",
    tags: ["Next.js", "TypeScript", "PWA"],
    accent: "from-[#4f8cff] to-[#22d3ee]",
    icon: IconWeb,
  },
  {
    title: "صناعة الألعاب",
    body: "تجارب لعب تعمل داخل المتصفح، بميكانيكا مضبوطة وإحساس لعب ثابت على الموبايل.",
    tags: ["Canvas", "WebGL", "Game Feel"],
    accent: "from-[#22d3ee] to-[#4f8cff]",
    icon: IconGame,
  },
  {
    title: "حلول الذكاء الاصطناعي",
    body: "أدوات ومساعدون على نماذج اللغة، يعملون داخل منتجك مع حماية صريحة لبياناتك.",
    tags: ["LLM", "RAG", "Automation"],
    accent: "from-[#8fb4ff] to-[#4f8cff]",
    icon: IconAI,
  },
];

function Logo() {
  return (
    <span className="relative inline-flex h-10 w-10 items-center justify-center">
      <svg viewBox="0 0 40 44" className="h-9 w-9" aria-hidden>
        <defs>
          <linearGradient id="nexus-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a9c6ff" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d="M20 1.6 36.6 11v22L20 42.4 3.4 33V11z" fill="none" stroke="url(#nexus-mark)" strokeWidth="1.5" opacity="0.85" />
        <path d="M14.4 29.2V14.8l11.2 14.4V14.8" fill="none" stroke="url(#nexus-mark)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.45),transparent_70%)] blur-md" aria-hidden />
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#a9c6ff]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" aria-hidden />
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div id="top" className="relative min-h-svh overflow-x-hidden">
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-veil opacity-60" />
        <div className="animate-drift absolute -top-40 -right-32 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,140,255,0.30),transparent_62%)] blur-3xl" />
        <div className="animate-drift-slow absolute top-32 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15),transparent_66%)] blur-3xl" />
        <div className="absolute inset-0 grain" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#04060c] to-transparent" />
      </div>

      {/* nav */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#04060c]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <Logo />
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-[0.32em] text-white/95" dir="ltr">NEXUS</span>
              <span className="mt-1 text-[10.5px] tracking-[0.12em] text-[#8b9bbd]">استوديو برمجيات</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13.5px] text-[#9aa8c6] md:flex">
            <a className="transition-colors hover:text-white" href="#pillars">الركائز</a>
            <a className="transition-colors hover:text-white" href="#identity">الهوية</a>
            <a className="transition-colors hover:text-white" href="#contact">التواصل</a>
          </nav>

          <a
            href="#contact"
            className="glow-neon rounded-full bg-[#4f8cff] px-4 py-2 text-[12.5px] font-semibold text-[#04060c] transition-transform duration-200 hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            ابدأ مشروعك
          </a>
        </div>
      </header>

      <main>
        {/* hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pt-20 lg:pb-24">
          <div className="rise">
            <SectionLabel>شركة تقنية · نصنع المنتج كاملاً</SectionLabel>

            <h1 className="mt-6 text-balance text-[clamp(2.05rem,6.6vw,3.85rem)] font-bold leading-[1.28] text-white">
              نبني برمجيات
              <span className="text-glow mt-2 block bg-gradient-to-l from-[#ffffff] via-[#cfe0ff] to-[#6ea8ff] bg-clip-text text-transparent">
                بمعايير المستقبل
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] text-[#9aa8c6] sm:text-base">
              من واجهات الويب والتطبيقات، إلى الألعاب وحلول الذكاء الاصطناعي: نصمّم ونطوّر منتجات سريعة،
              عربية بالكامل، وتعمل بسلاسة على أي شاشة.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pillars"
                className="glow-neon rounded-full bg-[#4f8cff] px-6 py-3 text-sm font-semibold text-[#04060c] transition-transform duration-200 hover:-translate-y-0.5"
              >
                استكشف الركائز
              </a>
              <a
                href="#identity"
                className="glass-soft rounded-full px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/[0.07]"
              >
                الهوية البصرية
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <dt className="text-[11px] tracking-[0.1em] text-[#7f8fb0]">أول نموذج</dt>
                <dd className="mt-1.5 text-lg font-semibold text-white">٢٤ ساعة</dd>
              </div>
              <div className="border-x border-white/[0.08] px-4">
                <dt className="text-[11px] tracking-[0.1em] text-[#7f8fb0]">دعم العربية</dt>
                <dd className="mt-1.5 text-lg font-semibold text-white">RTL</dd>
              </div>
              <div className="ps-4">
                <dt className="text-[11px] tracking-[0.1em] text-[#7f8fb0]">الركائز</dt>
                <dd className="mt-1.5 text-lg font-semibold text-white">٣ ركائز</dd>
              </div>
            </dl>
          </div>

          {/* visual */}
          <div className="rise rise-2 relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_65%_25%,rgba(79,140,255,0.24),transparent_62%)] blur-2xl"
            />

            <div className="glass relative rounded-[1.6rem] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4f8cff]/70" />
                </div>
                <span className="font-mono text-[11px] text-[#7f8fb0]" dir="ltr">nexus · build</span>
              </div>

              <div className="mt-4 space-y-3 text-[13px] leading-7 sm:text-[13.5px]">
                <p className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-[#22d3ee]">✓</span>
                  <span className="text-white/90">الهوية البصرية جاهزة: <span className="text-[#a9c6ff]">dark · glass · neon</span></span>
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-[#22d3ee]">✓</span>
                  <span className="text-white/90">دعم عربي كامل من اليمين لليسار، بخط مضبوط على كل مقاس</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-[#22d3ee]">✓</span>
                  <span className="text-white/90">تطبيق ويب تقدمي يعمل أوفلاين ويُثبَّت على الشاشة الرئيسية</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-[#4f8cff]">→</span>
                  <span className="text-[#a9c6ff]">جاهز للنشر على Vercel</span>
                </p>
                <p className="flex items-center gap-2 pt-1 font-mono text-[12px] text-[#7f8fb0]" dir="ltr">
                  <span className="text-[#22d3ee]">$</span> npm run deploy
                  <span className="caret inline-block h-3.5 w-[7px] translate-y-0.5 bg-[#4f8cff]" aria-hidden />
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                {["PWA", "RTL", "Dark Mode", "Next.js"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#c9d6f2]"
                    dir="ltr"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-4 ps-1 text-[11.5px] text-[#7f8fb0]">
              إضاءة نيون هادئة: تلفت النظر، ولا تُجهد العين.
            </p>
          </div>
        </section>

        {/* pillars */}
        <section id="pillars" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <SectionLabel>الركائز</SectionLabel>
              <h2 className="mt-4 text-balance text-[clamp(1.5rem,3.6vw,2.1rem)] font-semibold leading-snug text-white">
                ثلاث ركائز، وهوية واحدة
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] text-[#8b9bbd]">
              كل ركيزة تعمل بنفس اللغة البصرية ونفس معايير الأداء، لأن العميل يرى شركة واحدة لا ثلاثة استوديوهات.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="glass group relative overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-l ${pillar.accent} opacity-70`}
                />
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accent} text-[#04060c]`}
                >
                  {pillar.icon}
                </span>
                <h3 className="mt-5 text-[17px] font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-8 text-[#93a1bd]">{pillar.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[#a9b8d6]"
                      dir="ltr"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* identity */}
        <section id="identity" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 sm:px-8">
          <div className="glass overflow-hidden rounded-[1.6rem]">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              <div>
                <SectionLabel>الهوية</SectionLabel>
                <h2 className="mt-4 text-balance text-[clamp(1.4rem,3.2vw,1.9rem)] font-semibold leading-snug text-white">
                  وضع ليلي، زجاج، ونيون هادئ
                </h2>
                <p className="mt-3 max-w-md text-[13.5px] leading-8 text-[#93a1bd]">
                  نفس الهوية تنتقل من الموقع إلى التطبيق: خلفية داكنة، أسطح زجاجية، ولمسة نيون واحدة تحدد
                  نقطة التركيز بدل أن تنافسها.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { name: "الخلفية", value: "#04060C" },
                    { name: "النيون", value: "#4F8CFF" },
                    { name: "الثانوي", value: "#22D3EE" },
                  ].map((swatch) => (
                    <span
                      key={swatch.value}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pe-3 ps-1"
                    >
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: swatch.value }}
                        aria-hidden
                      />
                      <span className="text-[11.5px] text-[#c9d6f2]">{swatch.name}</span>
                      <span className="font-mono text-[10.5px] text-[#7f8fb0]" dir="ltr">{swatch.value}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-black/30 p-6">
                <p className="text-[11px] tracking-[0.14em] text-[#7f8fb0]">نموذج الخط</p>
                <p className="mt-3 text-2xl font-semibold leading-[1.5] text-white sm:text-[28px]">
                  الخط العربي ليس ترجمة للاتيني،
                  <br />
                  هو تصميم قائم بذاته.
                </p>
                <p className="mt-3 text-[12.5px] text-[#8b9bbd]">
                  IBM Plex Sans Arabic · أوزان ٣٠٠ إلى ٧٠٠ · تباعد أسطر مريح للقراءة الطويلة
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                  <span className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-[#c9d6f2]">اكتشف</span>
                  <span className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-[#c9d6f2]">تعلّم</span>
                  <span className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-[#c9d6f2]">استمتع</span>
                  <span className="ms-auto whitespace-nowrap text-[10.5px] text-[#7f8fb0]" dir="ltr">Discover · Learn · Enjoy</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-[#4f8cff]/25 bg-[linear-gradient(160deg,rgba(79,140,255,0.16),rgba(4,6,12,0.4))] p-7 sm:p-10">
            <div
              aria-hidden
              className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.35),transparent_65%)] blur-2xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-[clamp(1.35rem,3.2vw,1.85rem)] font-semibold leading-snug text-white">
                  نبدأ من فكرة، وننتهي بمنتج يعمل.
                </h2>
                <p className="mt-2 max-w-md text-[13.5px] text-[#b7c6e4]">
                  في النسخة الكاملة: نموذج تواصل مربوط بالبريد والواتساب، وحاسبة تكلفة تقديرية للمشروع.
                </p>
              </div>
              <a
                href="#pillars"
                className="glow-neon shrink-0 rounded-full bg-[#4f8cff] px-7 py-3.5 text-sm font-semibold text-[#04060c] transition-transform duration-200 hover:-translate-y-0.5"
              >
                ابدأ مشروعك
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/[0.07] px-5 py-7 text-[12px] text-[#7f8fb0] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <p className="text-[12.5px] text-white/85">NEXUS · استوديو برمجيات</p>
            <p className="mt-0.5">اكتشف · تعلّم · استمتع</p>
          </div>
        </div>
        <p dir="ltr" className="font-mono text-[11px] text-[#5f6d8a]">nexus · hero concept · 2026</p>
      </footer>
    </div>
  );
}
