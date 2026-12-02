import { externalRel } from "@/lib/own-sites";
/**
 * Google "Add to favorites" button (Favorites replaced Preferred sources in Dec 2026).
 * seobaza.com.ua is in Google's preferred sources / favorites; this button lets
 * readers add SEO Baza to their favorites in Google Search.
 * Docs: https://developers.google.com/search/docs/appearance/favorites
 * (deeplink option, no JavaScript needed).
 *
 * The button art is Google's official asset (favorites-button-assets.zip) and must
 * not be altered, so we ship it as a plain <img> (no Next.js optimization/recompression)
 * and swap light/dark versions via the `dark` class set by next-themes.
 */
export function GooglePreferredSource() {
  const href = "https://www.google.com/preferences/favorites?q=seobaza.com.ua";
  const alt = "Додати SEO Baza в улюблені в Google";

  return (
    <a
      href={href}
      target="_blank"
      rel={externalRel(href)}
      aria-label={alt}
      className="inline-block transition-opacity hover:opacity-80"
    >
      {/* Light theme */}
      <img
        src="/images/google-favorites/light.png"
        srcSet="/images/google-favorites/light.png 1x, /images/google-favorites/light@2x.png 2x"
        alt={alt}
        width={227}
        height={55}
        className="block h-auto w-[180px] dark:hidden"
      />
      {/* Dark theme */}
      <img
        src="/images/google-favorites/dark.png"
        srcSet="/images/google-favorites/dark.png 1x, /images/google-favorites/dark@2x.png 2x"
        alt={alt}
        width={227}
        height={55}
        className="hidden h-auto w-[180px] dark:block"
      />
    </a>
  );
}
