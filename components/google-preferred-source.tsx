import Script from "next/script";
/**
 * Google "Add to favorites" button in Ukrainian (Favorites replaced Preferred sources in Dec 2026).
 * seobaza.com.ua is in Google's favorites; this button lets readers add SEO Baza
 * to their favorites in Google Search.
 * Docs: https://developers.google.com/search/docs/appearance/favorites
 *
 * Google ships static button images only in English, so we use Google's standard
 * JavaScript implementation with data-lang="uk" (Olesia's decision 2026-12-02).
 * Two placeholders: light one hidden in dark mode and vice versa (next-themes `dark` class).
 * <noscript> falls back to the official English image with the deeplink.
 */
export function GooglePreferredSource() {
  const href = "https://www.google.com/preferences/favorites?q=seobaza.com.ua";

  return (
    <>
      <Script
        src="https://news.google.com/swg/js/v1/publisher.js"
        strategy="lazyOnload"
      />
      <div className="min-h-[40px]">
        <div className="dark:hidden">
          <div google-add-preferred-source-btn="" data-lang="uk" />
        </div>
        <div className="hidden dark:block">
          <div google-add-preferred-source-btn="" data-lang="uk" data-theme="dark" />
        </div>
        <noscript>
          <a href={href} target="_blank" rel="nofollow noopener">
            <img
              src="/images/google-favorites/light.png"
              alt="Додати SEO Baza в улюблені в Google"
              width={180}
              height={44}
            />
          </a>
        </noscript>
      </div>
    </>
  );
}
