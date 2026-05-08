import "./globals.scss";
import { Inter, DM_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-dm-sans'
});

export const metadata = {
  title: "Danielle Reth - Senior E-commerce Developer",
  description: "Senior E-commerce Developer with 7+ years experience building high-performing online stores. Expert in Shopify, WooCommerce, React, Next.js. Specialized in conversion optimization and scalable solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className} ${dmSans.variable}`}>
      <head>
        {/* Critical for mobile responsiveness */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Your favicons, manifest, etc. */}
        <link rel="icon" href="/Danielle-Reth-Portfolio/src/app/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        <title>Danielle Reth - Senior E-commerce Developer Portfolio</title>
        <meta name="description" content="Senior E-commerce Developer with 7+ years experience building conversion-focused e-commerce solutions. Shopify, WooCommerce, React, Next.js expertise. Available for freelance & contract missions." />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
