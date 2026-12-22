import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionRoot } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { portfolioData } from "@/data/portfolio";

const SITE_URL = "https://ayush-dass.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
  description:
    "Portfolio of Ayush Das, IT Engineer at Keysight Technologies specializing in full-stack engineering with Angular, React, Java Spring Boot, Node.js, and data analytics.",
  alternates: {
    canonical: "/",
  },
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
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon-dark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description:
      "Engineering scalable enterprise systems, supplier compliance workflows, and modern full-stack web experiences.",
    url: SITE_URL,
    siteName: portfolioData.profile.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${portfolioData.profile.name} — ${portfolioData.profile.role} at ${portfolioData.profile.company}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description:
      "IT Engineer at Keysight Technologies specializing in Angular, React, Java Spring Boot, and Node.js.",
    images: ["/og-image.png"],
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
    var color = isDark ? '#09090b' : '#f4f0eb';
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    if (metas.length > 0) {
      metas.forEach(function(m) { m.content = color; });
    } else {
      var m = document.createElement('meta');
      m.name = 'theme-color';
      m.content = color;
      document.head.appendChild(m);
    }
  } catch (e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.profile.name,
  url: SITE_URL,
  jobTitle: portfolioData.profile.role,
  worksFor: {
    "@type": "Organization",
    name: portfolioData.profile.company,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sikkim Manipal Institute of Technology",
  },
  sameAs: [portfolioData.profile.githubUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  homeLocation: {
    "@type": "Place",
    name: portfolioData.profile.homeLocation,
  },
  knowsAbout: portfolioData.skills.flatMap((category) => category.skills),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <MotionRoot>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
