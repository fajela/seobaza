// Відео, на яке веде анонс; на його власній сторінці анонс не показуємо.
export const LIVE_VIDEO_SLUG = "seo-2027-novorichnyi-strim";

/**
 * Внутрішньоконтентний банер поточного лайву. Один на сторінку, вставляється
 * після вступу перед першим H2 через MdxWithLiveBanner. Після стріму зняти
 * або перемкнути текст на запис.
 */
/**
 * Велика версія для головної: обкладинка стріму на всю ширину, як картки
 * новин, з плашкою наживо і підписом.
 */
export function LiveBannerLarge() {
  return (
    <a
      href="/videos/seo-2027-novorichnyi-strim"
      aria-label="Запис новорічного стріму SEO Baza 30 грудня"
      className="group relative block mb-8 max-w-3xl mx-auto rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-xl hover:border-accent/50 transition-all duration-300"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/videos/seo-2027-novorichnyi-strim.jpg"
        alt="Обкладинка новорічного стріму SEO Baza: десятеро SEOшників за святковим столом з кришталевою кулею 2027"
        className="w-full h-auto object-cover"
        width={1200}
        height={630}
      />
      <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/70 text-white text-sm font-semibold px-3 py-1.5">
        ▶ Запис стріму 30 грудня
      </span>
      <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-5 pt-10 pb-4 text-white">
        <span className="block font-bold text-lg sm:text-xl">
          SEO 2027: що на нас чекає. Новорічний стрім SEO Baza
        </span>
        <span className="block text-sm text-white/85">
          Десятеро SEOшників у ковпаках: уроки 2026 року і прогнози на 2027 про AI-пошук, посилання, агентів і MCP. Дивитися →
        </span>
      </span>
    </a>
  );
}

export function LiveBanner() {
  return (
    <aside
      aria-label="Запис стріму"
      // Текст банера не має потрапляти у сніпети і витяги для AI-відповідей.
      data-nosnippet=""
      className="not-prose my-10 flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-border bg-secondary/30 p-4"
    >
      <a href="/videos/seo-2027-novorichnyi-strim" className="shrink-0 block w-44 sm:w-52">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/videos/seo-2027-novorichnyi-strim.jpg"
          alt="Обкладинка новорічного стріму SEO Baza: десятеро SEOшників за святковим столом з кришталевою кулею 2027"
          className="w-full h-auto rounded-lg border border-border"
          width={1200}
          height={630}
        />
      </a>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
          ▶ Запис стріму 30 грудня
        </p>
        <p className="font-bold text-lg leading-snug m-0">
          SEO 2027: що на нас чекає. Новорічний стрім SEO Baza
        </p>
        <p className="text-sm text-muted-foreground m-0">
          Десятеро SEOшників у ковпаках: уроки 2026 року і прогнози на 2027 про AI-пошук, посилання, агентів і MCP.
        </p>
      </div>
      <a
        href="/videos/seo-2027-novorichnyi-strim"
        className="shrink-0 self-start sm:self-center px-4 py-2 rounded-lg bg-primary text-background text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Дивитися →
      </a>
    </aside>
  );
}
