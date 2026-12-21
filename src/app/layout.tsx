import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionRoot } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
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
