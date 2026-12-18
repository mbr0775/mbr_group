import "./globals.css";
import { miSansLatin } from '../../font/local'
import { siteName, siteUrl } from "../lib/site";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  verification: {
    google: "yGtkk6mSU4cI4BBQbCqWSOVf57uaKxFL8AZjvcOI430",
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
