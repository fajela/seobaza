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

// Phoenix Project (16.10–06.12.2026) знято 08.12.2026. Попередній блок:
// name "Phoenix Project", url https://t.me/phoenixprojectsale_bot?start=seobaza,
// wide /images/sponsors/phoenix-project-wide.jpg 1940×647, square /images/sponsors/phoenix-project-square.jpg 600×500.
export const PARTNER: Partner | null = null;
