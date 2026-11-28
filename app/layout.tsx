
import "@mantine/core/styles.css";
import {
  MantineProvider,
  ColorSchemeScript,
} from "@mantine/core";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});



export const metadata: Metadata = {

  title: {
    default: "claudegptai",
    template: "%s | claudegptai",
  },

  description:
    "Fastzlive brings you the latest breaking news, live updates, India news, world news, politics, business, technology, sports, entertainment, education, crime, agriculture and local headlines. Stay informed with timely news and important updates from India and around the world.",

  applicationName: "Cloudgptai",

 

  authors: [{ name: "claudegptai" }],
  creator: "claudegptai",
  publisher: "claudegptai",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "DhopHBOe3L8-ZxR5RzpTmYtl-qREqHPyCHufRqdT72E",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    
    siteName: "claudegptai",
    title: "Cloudgptai ",
    description:
      "Read the latest breaking news, India news, world news, politics, business, technology, sports and local updates on Fastzlive.",
    images: [
      {
        url: "/fastz.png",
        width: 512,
        height: 512,
        alt: "fastz",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "claudegptai",
    description:
      "Get the latest breaking news and live updates from India and around the world with Fastzlive.",
    images: ["/fastz.png"],
  },

  icons: {
    icon: "/fastz.png",
    shortcut: "/fastz.png",
    apple: "/fastz.png",
  },

  category: "news",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript />

        {/* Google AdSense Account Verification */}
        <meta
          name="google-adsense-account"
          content="ca-pub-5422038841401226"
        />

        {/* Bing Webmaster Verification */}
        <meta
          name="msvalidate.01"
          content="D8637ABD40A906283CD53357F69E615A"
        />
      </head>

      <body className={inter.className}>
        <MantineProvider defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
