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
        url: "/landscape-share.jpg",
        width: 1200,
        height: 630,
        alt: "Amir & Méhrati's Wedding",
         type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Amir & Méhrati's Wedding RSVP",
    description: "Join us on our wedding day!",
    images: ["/landscape-share.jpg"],
  },

  icons: {
  icon: [
    { url: "/icon.png", type: "image/png" },
  ],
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
