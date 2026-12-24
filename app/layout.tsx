import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayush Mantra Nungambakkam – Ayurveda and Siddha care",
  description:
    "Doctor-led Panchakarma and Siddha therapies for arthritis, spondylosis, chronic pain and stroke rehabilitation, at our Nungambakkam hospital or in your home.",

  icons: {
    icon: [
      {
        url: "/image.png",
        sizes: "any",
      },
      {
        url: "/image.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/image.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/image.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "icon",
        url: "/image.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/image.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#0B2D23" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${tamil.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before first paint so intro states don't flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
