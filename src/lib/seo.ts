/** Meta tags for link previews: WhatsApp, Facebook, X, Telegram, Discord, LinkedIn, iMessage, search. */
export const SITE_URL = "https://skyecorporation.my.id";

export function seo(opts: {
  title: string;
  description: string;
  path: string;
  image: "home" | "community" | "contact";
}) {
  const { title, description } = opts;
  const url = SITE_URL + opts.path;
  const image = `${SITE_URL}/og/${opts.image}.jpg`;
  const alt = `${title} (preview)`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Skye Corporation" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
