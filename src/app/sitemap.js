import { siteUrl } from "../lib/site";

export default function sitemap() {
  return ["/", "/portfolio"].map((path) => ({ url: new URL(path, siteUrl).href }));
}
