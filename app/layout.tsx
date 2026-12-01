import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  metadataBase: new URL("https://amir-mehrati-rsvp.vercel.app"),

  title: "Amir & Méhrati's Wedding RSVP",
  description: "Join us on our wedding day!",

  openGraph: {
    title: "Amir & Méhrati's Wedding RSVP",
    description: "Join us on our wedding day!",
    url: "https://amir-mehrati-rsvp.vercel.app/",
    siteName: "Amir & Méhrati",
    type: "website",
    images: [
      {
        url: "/landscape.png",
        width: 1648,
        height: 912,
        alt: "Amir & Méhrati's Wedding",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Amir & Méhrati's Wedding RSVP",
    description: "Join us on our wedding day!",
    images: ["/landscape.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
