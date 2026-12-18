import "./globals.css";
import { miSansLatin } from '../../font/local'
import { siteName, siteUrl } from "../lib/site";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  verification: {
    google: [
      "yGtkk6mSU4cI4BBQbCqWSOVf57uaKxFL8AZjvcOI430",
      "5A_AtDU5n3sN37xGJwm2AtccmdRr5H8rIlMWS_ez9R0",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${miSansLatin.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
