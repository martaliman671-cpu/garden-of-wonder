import type { Metadata } from "next";
import { siteMetadata } from "@/data/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteMetadata.siteName} | ${siteMetadata.tagline}`,
    template: `%s | ${siteMetadata.siteName}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.siteName,
    description: siteMetadata.description,
    url: siteMetadata.baseUrl,
    siteName: siteMetadata.siteName,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
