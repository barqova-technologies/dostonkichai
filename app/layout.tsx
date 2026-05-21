import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500"],
});

// Used as Devanagari fallback alongside Playfair — Cormorant pairs well visually.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-devanagari",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dostonkichai.com"),
  title: {
    default: "दोस्तों की चाय — Lucknow · chai • talks • vibes",
    template: "%s — दोस्तों की चाय",
  },
  description:
    "Doston Ki Chai — a tapri at Janeshwar Mishra Park, Gomti Nagar, Lucknow. Chai, bun maska, momos and slow nawabi evenings.",
  keywords: [
    "doston ki chai",
    "chai lucknow",
    "Janeshwar Mishra Park",
    "Gomti Nagar",
    "दोस्तों की चाय",
    "bun maska lucknow",
  ],
  openGraph: {
    title: "दोस्तों की चाय",
    description: "chai • talks • vibes",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#F7F1E8",
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('dkc-theme');var t=(s==='dark'||s==='light')?s:'light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi:ital@0;1&family=Kalam:wght@300;400;700&family=Caveat:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
