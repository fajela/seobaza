/**
 * Партнер місяця: банерний ексклюзив на сайті.
 * Один партнер на період. Щоб зняти банер, поставити PARTNER = null.
 * Поки PARTNER не null, синя смуга анонсу і LiveBanner у статтях вимкнені.
 * Угода й матеріали: C:\seobaza\sponsors\<папка>\README.md
 */
export type Partner = {
  name: string;
  /** Куди веде банер (з міткою рекламодавця, не вигадувати). */
  url: string;
  /** Широкий креатив для екранів від 640px, шлях у public. */
  wide: { src: string; width: number; height: number };
  /** Креатив 300×250 для мобільних, шлях у public. */
  square: { src: string; width: number; height: number };
  /** Необов'язкові варіанти для нічного режиму сайту (тема .dark). */
  wideDark?: { src: string; width: number; height: number };
  squareDark?: { src: string; width: number; height: number };
  alt: string;
  /** Період угоди, для довідки: банер сам не вимикається. */
  from: string;
  to: string;
};

// Phoenix Project: перша угода 16.10–06.12.2026 (знято 08.12.2026).
// Знову Партнер місяця 01.01–03.01.2027 (розклад від Олесі 01.01.2027), ті самі креативи.
// Рішення Олесі 01.01.2027: банер поставили пізно, тож тримаємо до пʼятничних 08.01 і знімаємо разом з їх публікацією.
export const PARTNER: Partner | null = {
  name: "Phoenix Project",
  url: "https://t.me/phoenixprojectsale_bot?start=seobaza",
  wide: { src: "/images/sponsors/phoenix-project-wide.jpg", width: 1940, height: 647 },
  square: { src: "/images/sponsors/phoenix-project-square.jpg", width: 600, height: 500 },
  alt: "Phoenix Project: лінкбілдинг під нішу й гео, стратегія, майданчики та розміщення",
  from: "2027-01-01",
  to: "2027-01-08",
};
