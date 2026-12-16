// Відео, на яке веде анонс; на його власній сторінці анонс не показуємо.
export const LIVE_VIDEO_SLUG = "kontent-inzhynirynh";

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
      href="/videos/kontent-inzhynirynh"
      aria-label="Анонс стріму про контент-інжиніринг"
      className="group relative block mb-8 max-w-3xl mx-auto rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-xl hover:border-accent/50 transition-all duration-300"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/videos/kontent-inzhynirynh.jpg"
        alt="Обкладинка стріму SEO Baza про контент-інжиніринг з Вовою Лучаніновим, Сашею Хіловою і Олесею Коробкою"
        className="w-full h-auto object-cover"
        width={1200}
        height={630}
      />
      <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/70 text-white text-sm font-semibold px-3 py-1.5">
        ● Стрім 16 грудня о 17:00
      </span>
      <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-5 pt-10 pb-4 text-white">
        <span className="block font-bold text-lg sm:text-xl">
          Контент-інжиніринг: як побудувати завод контенту і не спалити гроші на токенах
        </span>
        <span className="block text-sm text-white/85">
          Вова Лучанінов, Саша Хілова і Олеся Коробка. Як збудувати завод на десятки тисяч сторінок на місяць, щоб AI не вигадував факти, і скільки це коштує в токенах. Детальніше →
        </span>
      </span>
    </a>
  );
}

export function LiveBanner() {
  return (
    <aside
      aria-label="Анонс стріму"
      // Текст банера не має потрапляти у сніпети і витяги для AI-відповідей.
      data-nosnippet=""
      className="not-prose my-10 flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-border bg-secondary/30 p-4"
    >
      <a href="/videos/kontent-inzhynirynh" className="shrink-0 block w-44 sm:w-52">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/videos/kontent-inzhynirynh.jpg"
          alt="Обкладинка стріму SEO Baza про контент-інжиніринг з Вовою Лучаніновим, Сашею Хіловою і Олесею Коробкою"
          className="w-full h-auto rounded-lg border border-border"
          width={1200}
          height={630}
        />
      </a>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
          ● Стрім 16 грудня о 17:00
        </p>
        <p className="font-bold text-lg leading-snug m-0">
          Контент-інжиніринг: як побудувати завод контенту і не спалити гроші на токенах
        </p>
        <p className="text-sm text-muted-foreground m-0">
          Вова Лучанінов, Саша Хілова і Олеся Коробка. Як збудувати завод на десятки тисяч сторінок на місяць, щоб AI не вигадував факти, і скільки це коштує в токенах.
        </p>
      </div>
      <a
        href="/videos/kontent-inzhynirynh"
        className="shrink-0 self-start sm:self-center px-4 py-2 rounded-lg bg-primary text-background text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Детальніше →
      </a>
    </aside>
  );
}
