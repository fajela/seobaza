import { externalRel } from "@/lib/own-sites";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyCode } from "@/components/copy-code";

const TITLE = "Чорна п'ятниця 2026 в українському SEO: знижки | SEO Baza";
const DESCRIPTION =
  "Знижки й бонуси від українських SEO-компаній на Чорну п'ятницю 2026: Serpstat, Stus AI, PBN.LINK, VYDAI, Referr, UAHOSTING. Додайте свою пропозицію.";
const OG_IMAGE = "https://seobaza.com.ua/images/og/black-friday-2026.jpg";
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSey7ryJzTCv1N61XJNV8Lklf9J6_2BQBDZB2UUiqHTN-9rKwA/viewform";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    // Evergreen "general" page — self-canonical. The current year's archive
    // page (/events/<year>/black-friday-<year>) canonicals HERE while it is the
    // active season; when a new year is added it stops doing so automatically.
    canonical: "https://seobaza.com.ua/black-friday",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://seobaza.com.ua/black-friday",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Black Friday 2026 від SEO Baza: знижки від українських SEO-компаній",
      },
    ],
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// Current-season offers. Source of truth is the Google Form responses sheet
// (kept outside the repo, it holds private contacts); mirrored with SaleEvent
// markup in content/events/2026/black-friday-2026.mdx.
const OFFERS_2026 = [
  {
    id: "vydai",
    name: "VYDAI",
    title: "Знижка 20% на ліміти VYDAI",
    text: "Сервіс моніторингу видимості бренду у відповідях ШІ від Inweb. 8 грн замість 10 грн за ліміт.",
    dates: "24–30 листопада 2026",
    promo: null,
    url: "https://vydai.inweb.ua/",
    cta: "Перейти до VYDAI",
  },
  {
    id: "ineedtexts",
    name: "INeedTexts",
    title: "25% знижки на перше замовлення в INeedTexts",
    text: "Агенція копірайтингу: SEO-тексти, статті, гостьові публікації, переклади й локалізація понад 30 мовами.",
    dates: "16–30 листопада 2026",
    promo: "BlackFriday",
    url: "https://ineedtexts.com/ua/",
    cta: "Замовити тексти",
  },
  {
    id: "referr",
    name: "Referr",
    title: "$100 на баланс і 10% на Link Insertion від Referr",
    text: "Бонус $100 при поповненні від $400 на крауд-маркетинг і сабміти, плюс 10% на перше замовлення Link Insertion.",
    dates: "23–30 листопада 2026",
    promo: "BlackFRREF-26",
    url: "https://referr.com.ua/",
    cta: "Поповнити баланс",
  },
  {
    id: "uahosting",
    name: "UAHOSTING",
    title: "До -90% на перші місяці хостингу від UAHOSTING",
    text: "Для нових клієнтів: 1–3 місяці хостингу зі знижкою 90% на тарифи S і M або 60% на тарифи L. Тариф M-1 на 3 місяці за 30 грн замість 300 грн.",
    dates: "лише 27 листопада 2026",
    promo: "SEOBAZA26",
    url: "https://uahosting.com.ua/hosting.php",
    cta: "Обрати тариф",
  },
  {
    id: "seojobs",
    name: "SEO JOBS",
    title: "Виділена вакансія за €9 замість €25 у SEO JOBS",
    text: "Telegram-канал, який щодня збирає SEO-, GEO- та лінкбілдинг-вакансії з усього світу. Перша виділена вакансія з закріпом на добу за €9 замість €25.",
    dates: "лише 27 листопада 2026",
    promo: null,
    url: "https://t.me/seogeojobs",
    cta: "Відкрити канал SEO JOBS",
  },
  {
    id: "pbnseo",
    name: "PBN SEO PRO",
    title: "Знижка $100 на курс PBN SEO PRO",
    text: "Авторський курс Aleks Topal з PBN SEO в iGaming і не тільки: 8 модулів, заняття онлайн у Zoom раз на тиждень. Знижка $100 на всі пакети курсу.",
    dates: "13–31 жовтня 2026",
    promo: null,
    url: "https://pbnseo.pro/",
    cta: "Обрати пакет курсу",
  },
  {
    id: "pbnlink",
    name: "PBN.LINK",
    title: "До 24% знижки на пакети PBN-посилань від PBN.LINK",
    text: "Посилання на головних сторінках сайтів власної мережі відновлених доменів на 12 місяців. Тематичні пакети від $209 замість $275, iGaming 100 посилань за $1 980 замість $2 500.",
    dates: "20–30 листопада 2026",
    promo: "PBNBAZA26",
    url: "https://t.me/sales_pbn_link",
    cta: "Написати менеджеру",
  },
  {
    id: "serpstat",
    name: "Serpstat",
    title: "20% знижки на підписки Serpstat",
    text: "Платформа для аналізу пошуку й AI. Місяць від $55 замість $69, рік від $530 замість $828.",
    dates: "23–30 листопада 2026",
    promo: null,
    url: "https://serpstat.com/",
    cta: "Обрати підписку",
  },
  {
    id: "stusai",
    name: "Stus AI",
    title: "20% знижки на підписки Stus AI",
    text: "AI-платформа для автоматизації SEO на даних Serpstat. Starter $31,20 замість $39 на місяць або $310 замість $468 на рік.",
    dates: "23–30 листопада 2026",
    promo: null,
    url: "https://stus.ai/",
    cta: "Спробувати Stus AI",
  },
  {
    id: "esputnik",
    name: "eSputnik",
    title: "До 25% знижки на рік користування eSputnik",
    text: "Українська платформа клієнтських даних (CDP) для ритейлу та ecommerce. Знижка до 25% на рік для нових і поточних клієнтів, на всі канали, крім SMS і Viber, за умови оплати в гривні. Розмір знижки покаже форма на сторінці акції.",
    dates: "20–30 листопада 2026",
    promo: null,
    url: "https://get.esputnik.com/bf-akciya-26",
    cta: "Отримати знижку",
  },
  {
    id: "webpcstudio",
    name: "webPCstudio",
    title: "Безкоштовний перехід на PrestaShop 9.2 від webPCstudio",
    text: "Базовий перехід на PrestaShop 9.2 за 0 грн: оновлення чинного магазину, перенесення каталогу в погодженому обсязі або запуск магазину на основі товарів із маркетплейсу. Обсяг безкоштовних робіт погоджують письмово до старту.",
    dates: "заявки до 31 грудня 2026",
    promo: null,
    url: "https://webpcstudio.com/FreePrestaShopForYourBusiness?utm_source=seobaza&utm_medium=referral&utm_campaign=black_friday_2026&utm_content=prestashop_92_upgrade",
    cta: "Подати заявку",
  },
  {
    id: "insertlink",
    name: "INSERT.LINK",
    title: "30% знижки на пакет із 30 лістиклів від INSERT.LINK",
    text: "Self-service платформа для лінкбілдингу з API і MCP. Пакет із 30 лістиклів (статей-добірок) на сайтах, які активно сканують AI-боти, щоб бренд потрапляв у відповіді ChatGPT. Економія $1000.",
    dates: "лише 27 листопада 2026",
    promo: "SEOBAZA26",
    url: "https://t.me/insert_link_support",
    cta: "Написати в Telegram",
  },
  {
    id: "hyperhost",
    name: "HyperHost.UA",
    title: "Мінус 90% на віртуальний і безлімітний хостинг HyperHost.UA",
    text: "Український хостинг-провайдер з 2008 року. Знижка 90% на нові замовлення з оплатою на місяць або квартал. Максимальний тариф $6 замість $60.",
    dates: "лише 27 листопада 2026, з 00:00 до 23:59",
    promo: "BF_26_90",
    url: "https://hyperhost.ua/uk",
    cta: "Обрати хостинг",
  },
  {
    id: "phoenix",
    name: "Phoenix Project",
    title: "26% знижки на перше замовлення посилань від Phoenix Project",
    text: "Агенція лінкбілдингу та SEO, зокрема для гемблінгу й арбітражу. Перше замовлення від $300 зі знижкою 26%: $1 000 → $740. Повторне замовлення на другий місяць +10% посилань бонусом.",
    dates: "26–27 листопада 2026",
    promo: "PHOENIXBAZA26",
    url: "https://t.me/marketinginua/39",
    cta: "Деталі в Telegram",
  },
  {
    id: "linkiss",
    name: "LINKISS",
    title: "20% знижки на всі розміщення в каталозі LINKISS",
    text: "Каталог із понад 150 українських тематичних сайтів від власника: гостьові статті, link insertion, банери, наскрізні посилання у футерах. Знижка 20% на все для всіх.",
    dates: "25–30 листопада 2026",
    promo: null,
    url: "https://linkiss.pro/",
    cta: "Обрати сайти",
  },
  {
    id: "needmylink",
    name: "NeedMyLink",
    title: "20% кешбеку і стаття в подарунок від NeedMyLink",
    text: "Аутріч і лінкбілдинг під США, Велику Британію та ЄС. Повертають 20% від першого замовлення аутрічу і пишуть статтю в подарунок. Кешбек можна вивести або витратити на нові розміщення.",
    dates: "27–30 листопада 2026",
    promo: null,
    url: "https://needmylink.com/guest-posting-service?utm_source=seobaza&utm_medium=referral&utm_campaign=black_friday_2026",
    cta: "Замовити аутріч",
  },
  {
    id: "linkshub",
    name: "LinksHub",
    title: "До 20% знижки на ручний крауд і сабміти від LinksHub",
    text: "Ручний крауд і сабміти під вашим брендом для агенцій і команд. Нові клієнти, перші 3 місяці: крауд 100 грн замість 120 грн, сабміти 160 грн замість 200 грн.",
    dates: "для старту співпраці до 31 грудня 2026",
    promo: "BAZAHUB",
    url: "https://linkshub.agency/uk",
    cta: "Замовити крауд",
  },
  {
    id: "agentmention",
    name: "agentMention",
    title: "30% знижки на перший рік річних планів agentMention",
    text: "Відстеження видимості бренду у відповідях ChatGPT, Gemini, Perplexity, Claude та інших AI-асистентів: згадки, конкуренти, джерела і рекомендації. Знижка 30% на перший рік будь-якого річного плану, без промокоду.",
    dates: "23–30 листопада 2026",
    promo: null,
    url: "https://agentmention.ai/pricing?period=yearly",
    cta: "Обрати план",
  },
];

// Past seasons live on their own archive pages; the offers of each year are
// listed there with SaleEvent markup.
const ARCHIVE = [
  { year: "2025", href: "/events/2025/black-friday-2025" },
  { year: "2024", href: "/events/2024/black-friday-2024" },
  { year: "2023", href: "/events/2023/black-friday-2023" },
];

export default function BlackFridayPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <Breadcrumbs items={[{ name: "Головна", href: "/" }, { name: "Black Friday", href: "/black-friday" }]} />
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 text-center bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          💥 Чорна п'ятниця 2026: пропозиції українських SEO компаній
        </h1>

        <section className="mb-12 space-y-6">
          {OFFERS_2026.map((o) => (
            <article key={o.id} id={`${o.id}-black-friday`} className="rounded-2xl p-6 border border-border bg-muted/30">
              <h2 className="text-xl sm:text-2xl font-display mb-2">{o.title}</h2>
              <p className="mb-3">{o.text}</p>
              <p className="mb-3 text-sm">
                <strong>Діє:</strong> {o.dates}
              </p>
              {o.promo && (
                <p className="mb-4 flex flex-wrap items-center gap-2">
                  <strong>Промокод:</strong> <CopyCode code={o.promo} />
                </p>
              )}
              <a
                href={o.url}
                target="_blank"
                rel={externalRel(o.url)}
                className="text-primary hover:text-accent underline transition-colors"
              >
                {o.cta} 👈
              </a>
            </article>
          ))}
        </section>

        {/* Збір пропозицій на сезон 2026. Google Форма, заявки перевіряємо вручну. */}
        <section className="mb-12 rounded-2xl p-6 border-2 border-accent/50 bg-accent/10">
          <h2 className="text-xl sm:text-2xl font-display mb-3">
            Додайте свою пропозицію
          </h2>
          <p className="mb-4">
            Сторінка поповнюється до кінця листопада. Якщо ви українська компанія і не
            працюєте з рф, додайте свою пропозицію. Розміщення безкоштовне.
          </p>
          <a
            href={FORM_URL}
            target="_blank"
            rel={externalRel(FORM_URL)}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Додати пропозицію
          </a>
        </section>

        <section className="p-6 bg-muted/30 rounded-xl border border-border">
          <h2 className="text-xl font-display mb-3">Пропозиції минулих років</h2>
          <ul className="space-y-2">
            {ARCHIVE.map((a) => (
              <li key={a.year}>
                <Link href={a.href} className="text-primary hover:text-accent underline transition-colors">
                  Чорна п'ятниця {a.year} в українському SEO
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
