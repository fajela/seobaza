import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { computeReadingTime } from "./articles";
import { ukMonthName } from "./months";

const RATING_DIR = path.join(process.cwd(), "content/rating");


export interface Rating {
  title: string;
  h1: string;
  description: string;
  date: string;
  time?: string;
  image?: string;
  author: string;
  readingTime: number;
  content: string;
  /** "2026-10": file name, also the anchor id of the month in the archive block. */
  month: string;
  /** "Жовтень 2026" */
  period: string;
}

/** All published monthly files (content/rating/YYYY-MM.mdx), newest first. */
export function getPublishedRatings(): Rating[] {
  if (!fs.existsSync(RATING_DIR)) return [];
  const files = fs
    .readdirSync(RATING_DIR)
    .filter((f) => /^\d{4}-\d{2}\.mdx$/.test(f))
    .sort()
    .reverse();
  const out: Rating[] = [];
  for (const file of files) {
    const { data, content } = matter(fs.readFileSync(path.join(RATING_DIR, file), "utf8"));
    if (data.status === "draft") continue;
    const month = file.replace(/\.mdx$/, "");
    const [yyyy, mm] = month.split("-");
    out.push({
      title: String(data.title),
      h1: String(data.h1 || data.title),
      description: String(data.description ?? ""),
      date: data.date ? String(data.date).slice(0, 10) : "",
      time: typeof data.time === "string" ? data.time : undefined,
      image: typeof data.image === "string" ? data.image : undefined,
      author: String(data.author ?? "Олеся Коробка"),
      readingTime: computeReadingTime(content),
      content,
      month,
      period: `${ukMonthName(mm)} ${yyyy}`,
    });
  }
  return out;
}

/** The newest published month, shown in full at /rating. */
export function getCurrentRating(): Rating | null {
  return getPublishedRatings()[0] ?? null;
}

/** Older published months, shown folded under the current one on the same /rating page. */
export function getPastRatings(): Rating[] {
  return getPublishedRatings().slice(1);
}

/**
 * The part of a month's text that goes into the archive block: from the first
 * "## " heading (the top) up to the closing "---" paragraph. The intro, the
 * "how it was made" block and the call to action belong to the current month only.
 */
export function archiveBody(content: string): string {
  const start = content.search(/^## /m);
  let body = start >= 0 ? content.slice(start) : content;
  const end = body.search(/^---\s*$/m);
  if (end >= 0) body = body.slice(0, end);
  return body.trim();
}

export interface RatingBadge {
  /** e.g. "№1 у рейтингу SEO Baza, жовтень 2026" */
  label: string;
  href: string;
}

/**
 * Badges for a person page: one per published monthly rating the person is in.
 * Frontmatter of each content/rating/YYYY-MM.mdx lists `top` (ordered, index =
 * place) and `others` (unordered) as sb-ids.
 */
export function getRatingBadges(id: string): RatingBadge[] {
  if (!fs.existsSync(RATING_DIR)) return [];
  const out: RatingBadge[] = [];
  const files = fs.readdirSync(RATING_DIR).filter((f) => /^\d{4}-\d{2}\.mdx$/.test(f)).sort().reverse();
  let newest = true;
  for (const file of files) {
    const { data } = matter(fs.readFileSync(path.join(RATING_DIR, file), "utf8"));
    if (data.status === "draft") continue;
    // The newest month is the page itself; older months open their folded block via the anchor.
    const href = newest ? "/rating" : `/rating#${file.replace(/\.mdx$/, "")}`;
    newest = false;
    const [yyyy, mm] = file.replace(/\.mdx$/, "").split("-");
    const period = `${ukMonthName(mm).toLowerCase()} ${yyyy}`;
    const top: string[] = Array.isArray(data.top) ? data.top.map(String) : [];
    const others: string[] = Array.isArray(data.others) ? data.others.map(String) : [];
    const place = top.indexOf(id);
    if (place >= 0) out.push({ label: `№${place + 1} у рейтингу SEO Baza, ${period}`, href });
    else if (others.includes(id)) out.push({ label: `У рейтингу SEO Baza, ${period}`, href });
  }
  return out;
}
