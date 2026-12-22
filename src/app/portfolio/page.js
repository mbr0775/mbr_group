import Image from "next/image";
import Link from "next/link";
import { businessGroups } from "../../lib/businesses";
import { pageMetadata, siteUrl } from "../../lib/site";

export const metadata = pageMetadata(
  "/portfolio",
  "Business Directory and Subsidiaries | MBR Group",
  "Explore MBR Group subsidiaries by industry, from Tokilo Technologies and Agroherds to Shipzem and Tripzem. Find each business and the services it provides."
);

const directoryUrl = siteUrl + "/portfolio";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: "Business directory", item: directoryUrl },
      ],
    },
    {
      "@type": "ItemList",
      name: "MBR Group business directory",
      numberOfItems: businessGroups.flatMap((group) => group.items).length,
      itemListElement: businessGroups.flatMap((group) => group.items).map((business, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: business.name,
        description: business.description,
        url: directoryUrl + business.href,
      })),
    },
  ],
};

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/">
            <Image src="/mbrlogo.png" width={64} height={64} alt="MBR Group home" />
          </Link>
          <Link href="/#contact" className="font-medium text-[#264169] hover:underline">Contact MBR Group</Link>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
          <Link href="/" className="underline underline-offset-4">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">Business directory</span>
        </nav>
        <h1 className="text-4xl font-bold tracking-tight text-[#264169] sm:text-6xl">MBR Group business directory</h1>
        <p className="mt-5 max-w-2xl text-lg text-gray-600">
          MBR Group was founded in Sri Lanka in 2024. Browse its 13 businesses
          across technology, agriculture, food, transport, energy, travel and finance,
          then explore the services of each subsidiary.
        </p>
        <div className="mt-12 space-y-9">
          {businessGroups.map(({ category, items }) => (
            <section key={category} className="grid gap-5 border-t border-gray-200 pt-6 sm:grid-cols-3">
              <h2 className="text-xl font-semibold text-[#264169]">{category}</h2>
              <ul className="space-y-4 sm:col-span-2">
                {items.map(({ name, href, description }) => (
                  <li key={href} id={href.slice(1)} className="scroll-mt-6">
                    <h3 className="text-lg font-semibold">
                      <a className="underline decoration-gray-300 underline-offset-4 hover:text-[#264169]" href={"/" + href}>{name}</a>
                    </h3>
                    <p className="mt-1 text-gray-600">{description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
