import React, { useMemo, useRef, useState } from 'react';

const COPY = {
  ru: {
    badge: 'Ереван • ул. Пушкина, 38',
    navServices: 'Услуги',
    navMasters: 'Мастера',
    navGallery: 'Работы',
    ctaTop: 'Записаться',
    heroTitleA: 'Точная геометрия и ',
    heroTitleB: 'сервис без суеты',
    heroDesc:
      'Стрижки под форму черепа, живое расписание по мастерам и мгновенный расчет стоимости. Сделано как витрина для масштабирования до CRM.',
    heroBtn: 'Выбрать время',
    heroPrice: 'Прайс и расчет',
    statRating: 'На картах',
    statHours: 'Ежедневно',
    statScale: 'Архитектура',
    statScaleVal: 'CRM-ready',
    promoTag: 'Первый визит',
    promoTitle: 'Комбо-старт со скидкой 15%',
    promoDesc: 'Промокод KENTRON15 при онлайн-бронировании.',
    servicesTitle: 'Конфигуратор услуг',
    servicesSub: 'Отметь базовую услугу и допы — цена и время пересчитаются сами.',
    addonLabel: 'Доп. опция',
    mastersTitle: 'Мастера и загрузка',
    mastersSub: 'У каждого барбера своя сетка занятых слотов на сегодня.',
    freeSlots: 'свободно',
    galleryTitle: 'Примеры работ',
    galleryFilters: ['Все', 'Fade', 'Борода', 'Классика'],
    bookingTitle: 'Онлайн-запись',
    totalLabel: 'Итого к оплате',
    durationLabel: 'Длительность',
    min: 'мин',
    namePh: 'Имя',
    phonePh: '+374 (__) __-__-__',
    submit: 'Подтвердить бронь',
    submitting: 'Отправляем (сервер может просыпаться)...',
    errFields: 'Заполни имя и телефон',
    errApiUrl: 'Не задан VITE_API_URL на Vercel',
    errNetwork: 'Нет ответа от сервера. Проверь CORS / ALLOWED_ORIGINS и логи Render.',
    doneTitle: 'Бронь зафиксирована',
    doneSub: 'Заявка отправлена в Telegram через FastAPI.',
    reset: 'Новая запись',
    apiHint: 'Подключено к /api/bookings (FastAPI + Telegram webhook)',
  },
  hy: {
    badge: 'Երևան • Պուշկինի փ., 38',
    navServices: 'Ծառայություններ',
    navMasters: 'Վարպետներ',
    navGallery: 'Աշխատանքներ',
    ctaTop: 'Գրանցվել',
    heroTitleA: 'Ճշգրիտ ձև և ',
    heroTitleB: 'սպասարկում առանց քաշքշուկի',
    heroDesc:
      'Սանրվածքներ՝ ըստ դիմագծերի, կենդանի գրաֆիկ ըստ վարպետի և գնի ավտոմատ հաշվարկ։ Կառուցված է՝ հետագայում CRM-ին միացնելու համար։',
    heroBtn: 'Ընտրել ժամ',
    heroPrice: 'Գնացուցակ',
    statRating: 'Քարտեզներում',
    statHours: 'Ամեն օր',
    statScale: 'Ճարտարապետություն',
    statScaleVal: 'CRM-ready',
    promoTag: 'Առաջին այց',
    promoTitle: 'Կոմբո՝ 15% զեղչով',
    promoDesc: 'Պրոմոկոդ՝ KENTRON15 առցանց ամրագրման դեպքում։',
    servicesTitle: 'Ծառայությունների կոնֆիգուրատոր',
    servicesSub: 'Ընտրիր հիմնական ծառայությունը և հավելումները՝ գինն ու տևողությունը կթարմացվեն։',
    addonLabel: 'Հավելում',
    mastersTitle: 'Վարպետներ և գրաֆիկ',
    mastersSub: 'Յուրաքանչյուր վարպետ ունի իր զբաղված ժամերը։',
    freeSlots: 'ազատ',
    galleryTitle: 'Աշխատանքների օրինակներ',
    galleryFilters: ['Բոլորը', 'Fade', 'Մորուք', 'Դասական'],
    bookingTitle: 'Առցանց գրանցում',
    totalLabel: 'Ընդամենը',
    durationLabel: 'Տևողություն',
    min: 'րոպե',
    namePh: 'Անուն',
    phonePh: '+374 (__) __-__-__',
    submit: 'Հաստատել ամրագրումը',
    submitting: 'Ուղարկվում է...',
    errFields: 'Լրացրու անունը և հեռախոսահամարը',
    errApiUrl: 'VITE_API_URL-ը նշված չէ Vercel-ում',
    errNetwork: 'Կապ չկա սերվերի հետ։ Ստուգիր CORS / ALLOWED_ORIGINS և Render-ի լոգերը։',
    doneTitle: 'Ամրագրումը գրանցված է',
    doneSub: 'Հայտը ուղարկվել է Telegram՝ FastAPI-ով։',
    reset: 'Նոր գրանցում',
    apiHint: 'Միացված է /api/bookings (FastAPI + Telegram webhook)',
  },
};

const BASE_SERVICES = [
  { id: 'fade', ru: 'Fade / Кроп', hy: 'Fade / Քրոփ', price: 8000, mins: 50, tag: 'Топ' },
  { id: 'classic', ru: 'Классическая стрижка', hy: 'Դասական սանրվածք', price: 7000, mins: 45, tag: 'База' },
  { id: 'beard', ru: 'Моделирование бороды', hy: 'Մորուքի ձևավորում', price: 5000, mins: 30, tag: 'Уход' },
];

const ADDONS = [
  { id: 'towel', ru: 'Горячее полотенце + масла', hy: 'Տաք սրբիչ + յուղեր', price: 2000, mins: 15 },
  { id: 'blackmask', ru: 'Очищение кожи (black mask)', hy: 'Մաշկի մաքրում', price: 2500, mins: 15 },
  { id: 'express', ru: 'Вне очереди / VIP-слот', hy: 'Առաջնահերթ ժամ', price: 3000, mins: 0 },
];

const MASTERS = [
  {
    id: 'aram',
    name: 'Арам',
    role: 'Lead Barber • 6y',
    booked: ['12:30', '15:30', '18:30'],
    accent: 'from-amber-500/30 to-orange-600/10',
  },
  {
    id: 'david',
    name: 'Давид',
    role: 'Fade Specialist • 4y',
    booked: ['11:00', '14:00', '20:00'],
    accent: 'from-rose-500/25 to-amber-500/10',
  },
  {
    id: 'tigran',
    name: 'Тигран',
    role: 'Classic & Beard • 3y',
    booked: ['14:00', '17:00'],
    accent: 'from-sky-500/25 to-indigo-500/10',
  },
];

const SLOTS = ['11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00'];

const GALLERY = [
  { id: 1, title: 'Low Taper Fade', cat: 'Fade', meta: '45 min • Matte clay' },
  { id: 2, title: 'Razor Beard Lineup', cat: 'Борода', meta: '30 min • Cedar oil' },
  { id: 3, title: 'Executive Contour', cat: 'Классика', meta: '50 min • Scissor cut' },
  { id: 4, title: 'Skin Fade + Crop', cat: 'Fade', meta: '55 min • Foil shaver' },
];

export default function App() {
  const [lang, setLang] = useState('ru');
  const t = COPY[lang];
  const formRef = useRef(null);

  const [baseId, setBaseId] = useState('fade');
  const [addons, setAddons] = useState(['towel']);
  const [masterId, setMasterId] = useState('aram');
  const [slot, setSlot] = useState('17:00');
  const [filter, setFilter] = useState('Все');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeMaster = MASTERS.find((m) => m.id === masterId) || MASTERS[0];
  const activeBase = BASE_SERVICES.find((s) => s.id === baseId) || BASE_SERVICES[0];

  const totals = useMemo(() => {
    const addonSum = ADDONS.filter((a) => addons.includes(a.id)).reduce(
      (acc, item) => ({ price: acc.price + item.price, mins: acc.mins + item.mins }),
      { price: 0, mins: 0 }
    );
    return {
      price: activeBase.price + addonSum.price,
      mins: activeBase.mins + addonSum.mins,
    };
  }, [activeBase, addons]);

  const toggleAddon = (id) => {
    setSent(false);
    setErrorMsg('');
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleMasterPick = (m) => {
    setMasterId(m.id);
    const firstFree = SLOTS.find((s) => !m.booked.includes(s));
    if (firstFree) setSlot(firstFree);
    setSent(false);
    setErrorMsg('');
  };

  const visibleGallery =
    filter === 'Все' || filter === 'Բոլորը'
      ? GALLERY
      : GALLERY.filter((g) => g.cat.toLowerCase() === filter.toLowerCase());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || !cleanPhone) {
      setErrorMsg(t.errFields);
      return;
    }

    const rawApiUrl = import.meta.env.VITE_API_URL;
    if (!rawApiUrl) {
      setErrorMsg(t.errApiUrl);
      return;
    }

    const payload = {
      lang,
      master: activeMaster.name,
      slot,
      baseService: activeBase.id,
      addons,
      totalAmd: totals.price,
      durationMin: totals.mins,
      client: { name: cleanName, phone: cleanPhone },
    };

    setSubmitting(true);
    try {
      const endpoint = `${rawApiUrl.trim().replace(/\/+$/, '')}/api/bookings`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status}: ${text || 'Ошибка сервера'}`);
      }

      setSent(true);
      setName('');
      setPhone('');
    } catch (err) {
      console.error('BOOKING_ERROR', err);
      if (err instanceof TypeError) {
        setErrorMsg(t.errNetwork);
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Ошибка отправки');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-amber-400 selection:text-black">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(245,158,11,0.14),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(251,191,36,0.08),transparent_35%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_14px_#fbbf24]" />
            <span className="text-sm font-black tracking-[0.22em] uppercase">CENTER CUTS</span>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#config" className="transition hover:text-white">{t.navServices}</a>
            <a href="#masters" className="transition hover:text-white">{t.navMasters}</a>
            <a href="#gallery" className="transition hover:text-white">{t.navGallery}</a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs">
              {['ru', 'hy'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-2.5 py-1 font-semibold uppercase transition cursor-pointer ${
                    lang === code ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-black transition hover:bg-amber-300 cursor-pointer"
            >
              {t.ctaTop}
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <section className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-medium text-amber-300">
              {t.badge}
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              {t.heroTitleA}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                {t.heroTitleB}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{t.heroDesc}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-amber-300 cursor-pointer"
              >
                {t.heroBtn}
              </button>
              <a
                href="#config"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400/50"
              >
                {t.heroPrice}
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-black">4.9 ★</div>
                <div className="text-xs text-zinc-500">{t.statRating}</div>
              </div>
              <div>
                <div className="text-2xl font-black">10–22</div>
                <div className="text-xs text-zinc-500">{t.statHours}</div>
              </div>
              <div>
                <div className="text-2xl font-black text-amber-300">{t.statScaleVal}</div>
                <div className="text-xs text-zinc-500">{t.statScale}</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-amber-300">
              <span className="uppercase tracking-widest">{t.promoTag}</span>
              <span className="rounded-full border border-amber-400/30 px-2.5 py-0.5 font-mono">KENTRON15</span>
            </div>
            <div className="mt-10 text-2xl font-bold">{t.promoTitle}</div>
            <p className="mt-2 text-sm text-zinc-400">{t.promoDesc}</p>
            <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-5">
              <div>
                <div className="text-xs text-zinc-500">{t.totalLabel}</div>
                <div className="text-3xl font-black text-amber-400">{totals.price.toLocaleString()} AMD</div>
              </div>
              <div className="text-right text-xs text-zinc-400">
                ~{totals.mins} {t.min}
              </div>
            </div>
          </div>
        </section>

        <section id="config" className="mt-24 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{t.servicesTitle}</h2>
            <p className="mt-1 text-sm text-zinc-400">{t.servicesSub}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {BASE_SERVICES.map((s) => {
                const active = s.id === baseId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setBaseId(s.id);
                      setSent(false);
                      setErrorMsg('');
                    }}
                    className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                      active
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-wider text-amber-300">{s.tag}</div>
                    <div className="mt-1 font-semibold">{lang === 'ru' ? s.ru : s.hy}</div>
                    <div className="mt-3 text-sm font-bold text-zinc-200">{s.price.toLocaleString()} AMD</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">{t.addonLabel}</div>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {ADDONS.map((a) => {
                  const checked = addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAddon(a.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left text-xs transition cursor-pointer ${
                        checked
                          ? 'border-emerald-400/70 bg-emerald-400/10 text-white'
                          : 'border-white/10 bg-zinc-900/50 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <div className="font-semibold">{lang === 'ru' ? a.ru : a.hy}</div>
                      <div className="mt-1 text-[11px] opacity-80">+{a.price.toLocaleString()} AMD</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div id="masters" className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{t.mastersTitle}</h2>
            <p className="mt-1 text-sm text-zinc-400">{t.mastersSub}</p>

            <div className="mt-6 space-y-3">
              {MASTERS.map((m) => {
                const selected = m.id === masterId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleMasterPick(m)}
                    className={`w-full rounded-2xl border bg-gradient-to-r ${m.accent} p-4 text-left transition cursor-pointer ${
                      selected ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white">{m.name}</div>
                        <div className="text-xs text-zinc-300/80">{m.role}</div>
                      </div>
                      <span className="rounded-lg bg-black/40 px-2.5 py-1 text-[11px] text-amber-300">
                        {SLOTS.length - m.booked.length} {t.freeSlots}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="gallery" className="mt-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{t.galleryTitle}</h2>
            <div className="flex flex-wrap gap-2">
              {t.galleryFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    filter === f ? 'bg-amber-400 text-black font-bold' : 'border border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleGallery.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-zinc-900/50 p-5 transition hover:-translate-y-0.5 hover:border-amber-400/50"
              >
                <div className="mb-6 flex h-28 items-end rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 p-3">
                  <span className="rounded bg-black/60 px-2 py-0.5 text-[11px] text-amber-300">{item.cat}</span>
                </div>
                <div className="font-bold">{item.title}</div>
                <div className="mt-1 text-xs text-zinc-500">{item.meta}</div>
              </div>
            ))}
          </div>
        </section>

        <section ref={formRef} className="mt-20 rounded-3xl border border-white/10 bg-zinc-900/60 p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">{t.bookingTitle}</h2>
              <p className="mt-1 text-xs text-zinc-400">{t.apiHint}</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-zinc-400">{t.durationLabel}: {totals.mins} {t.min}</div>
              <div className="text-2xl font-black text-amber-400">{totals.price.toLocaleString()} AMD</div>
            </div>
          </div>

          {sent ? (
            <div className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6">
              <div className="text-lg font-bold text-emerald-300">{t.doneTitle}</div>
              <p className="mt-1 text-sm text-zinc-200">
                {t.doneSub} — {activeMaster.name} • {slot}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setErrorMsg('');
                }}
                className="mt-4 text-xs font-semibold uppercase tracking-wider text-amber-300 underline cursor-pointer"
              >
                {t.reset}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((s) => {
                  const busy = activeMaster.booked.includes(s);
                  const active = slot === s && !busy;
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={busy}
                      onClick={() => setSlot(s)}
                      className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                        busy
                          ? 'cursor-not-allowed border-white/5 bg-zinc-950 text-zinc-600 line-through'
                          : active
                            ? 'border-amber-400 bg-amber-400 text-black cursor-pointer'
                            : 'border-white/10 bg-zinc-950 text-zinc-300 hover:border-white/30 cursor-pointer'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePh}
                  className="rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-amber-400"
                />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePh}
                  className="rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-amber-400"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-amber-400 py-4 text-sm font-black text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {submitting ? t.submitting : t.submit}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}