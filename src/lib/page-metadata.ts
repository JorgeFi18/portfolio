import type { Metadata } from "next";
import { dictionaries } from "@/content/copy";
import { profile } from "@/content/profile";
import type { Locale } from "@/lib/locale";

// Metadata for pages under the homepage. Next.js replaces nested objects from the
// layout instead of merging them, so each page has to state them in full.
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image: string;
  type?: "website" | "article";
}): Metadata {
  const other = locale === "es" ? "en" : "es";
  const fullTitle = `${title} · ${profile.name}`;
  const images = [{ url: image, width: 1200, height: 630, alt: fullTitle }];

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { es: `/es${path}`, en: `/en${path}`, "x-default": `/es${path}` },
    },
    openGraph: {
      title: fullTitle,
      description,
      locale: dictionaries[locale].meta.ogLocale,
      alternateLocale: [dictionaries[other].meta.ogLocale],
      type,
      siteName: profile.name,
      url: `/${locale}${path}`,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
