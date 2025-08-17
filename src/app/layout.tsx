import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StatGazer — Education, Research & Blockchain",
  description:
    "StatGazer LLC delivers high-impact education and applied research in Data Science, Economics, and Programming.",
  metadataBase: new URL("https://statgazer.com"),
  openGraph: {
    title: "StatGazer — Education, Research & Blockchain",
    description:
      "Education & Training • Research & Modeling • IT & Blockchain Solutions",
    url: "https://statgazer.com",
    siteName: "StatGazer",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">{children}</body>
    </html>
  );
}
