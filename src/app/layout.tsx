import type { Metadata } from "next";
import FontLoader from "@/components/ui/FontLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav Sharma | Full-Stack Software Engineer",
  description:
    "Portfolio of Pranav Sharma — Computer Science undergraduate (B.Tech '28) building full-stack web applications, Java/Spring Boot enterprise back-ends, MERN platforms, and Python AI/data systems.",
  keywords: [
    "Pranav Sharma",
    "Full-Stack Developer",
    "Software Engineer",
    "Java Developer",
    "Spring Boot",
    "MERN Stack",
    "Next.js",
    "FastAPI",
    "Python",
    "Medi-Caps University",
    "Indore",
  ],
  authors: [{ name: "Pranav Sharma" }],
  openGraph: {
    title: "Pranav Sharma — Full-Stack Software Engineer",
    description:
      "Full-stack web platforms, Java & Spring Boot enterprise systems, and AI/data engineering by Pranav Sharma.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <FontLoader />
        {children}
      </body>
    </html>
  );
}
