import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rainy Bhatt, SDET and AI/LLM test engineer",
  description:
    "Rainy Bhatt is an SDET and AI automation engineer in Ahmedabad. She tests chatbots, voicebots and web and mobile apps with Cypress, Postman and JMeter.",
  openGraph: {
    title: "Rainy Bhatt, SDET and AI/LLM test engineer",
    description: "Testing chatbots, voicebots and the apps around them. Ahmedabad.",
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#ddd6c6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script below adds the "js" class before React hydrates; that difference is intended.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=STIX+Two+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
