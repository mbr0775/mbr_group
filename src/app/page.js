import { logoUrl, pageMetadata, siteName, siteUrl } from "../lib/site";
import Navigation from "./navigation/navigations";
import ServicesCategories from "./Screens/services/services_categories";
import HomeSlideshow from "./home/Homescreen";
import AboutPage from "./about/About";
import InnovationPage from "./innovation/innovation";
import OurBusiness from "./Ourbusiness/Ourbusiness";
import Contact from "./contact/contact";

export const metadata = pageMetadata(
  "/",
  "MBR Group Sri Lanka | Official Website",
  "Founded in Sri Lanka by Abdul Nasar Mubassir in 2024, MBR Group brings together businesses in technology, agriculture, food, transport, energy, travel and finance."
);

const organizationId = siteUrl + "/#organization";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      url: siteUrl + "/",
      logo: logoUrl,
      description: "MBR Group is a diversified business group founded in Sri Lanka in 2024 by Abdul Nasar Mubassir, with offices in Colombo and Polonnaruwa.",
      email: "info.mbrgoc@gmail.com",
      telephone: "+94705373833",
      address: [
        { "@type": "PostalAddress", name: "Head Office", addressLocality: "Colombo", addressCountry: "LK" },
        { "@type": "PostalAddress", name: "Sub Head Office", addressLocality: "Polonnaruwa", addressCountry: "LK" },
      ],
      foundingDate: "2024",
      foundingLocation: { "@type": "Country", name: "Sri Lanka" },
      founder: { "@type": "Person", name: "Abdul Nasar Mubassir" },
    },
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl + "/",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Navigation />
      <main>
        <section id="home">
          <HomeSlideshow />
        </section>

        <section id="about">
          <AboutPage />
        </section>

        <section id="businesses">
          <OurBusiness />
        </section>

        <section id="innovation">
          <InnovationPage />
        </section>

        <Contact />

        <ServicesCategories />
      </main>
    </>
  );
}
