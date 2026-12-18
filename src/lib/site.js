export const siteUrl = "https://mbr-group.vercel.app";
export const siteName = "MBR Group";
export const logoUrl = siteUrl + "/mbrlogo.png";

export function pageMetadata(path, title, description) {
  const url = new URL(path, siteUrl).href;
  const image = { url: logoUrl, width: 500, height: 500, alt: siteName };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, url, title, description, images: [image] },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
