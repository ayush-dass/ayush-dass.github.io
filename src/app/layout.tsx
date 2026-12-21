import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionRoot } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
  description:
    "Portfolio of Ayush Das, IT Engineer at Keysight Technologies specializing in full-stack engineering with Angular, React, Java Spring Boot, Node.js, and data analytics.",
  keywords: [
    "Ayush Das",
    "Software Engineer",
    "IT Engineer",
    "Keysight Technologies",
    "Full-Stack Developer",
    "Angular",
    "React",
    "Java Spring Boot",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: portfolioData.profile.name, url: portfolioData.profile.githubUrl }],
  creator: portfolioData.profile.name,
  openGraph: {
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description:
      "Engineering scalable enterprise systems, supplier compliance workflows, and modern full-stack web experiences.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description:
      "IT Engineer at Keysight Technologies specializing in Angular, React, Java Spring Boot, and Node.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || (stored !== 'light' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.profile.name,
  jobTitle: portfolioData.profile.role,
  worksFor: {
    "@type": "Organization",
    name: "Keysight Technologies",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sikkim Manipal Institute of Technology",
  },
  sameAs: [portfolioData.profile.githubUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guwahati",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg)]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionRoot>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
