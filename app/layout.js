import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata = {
  title: {
    default: "Versenext - Digital Agency | Web Development & Digital Marketing",
    template: "%s | Versenext"
  },
  description: "Versenext delivers cutting-edge web development, SEO optimization, digital marketing, video editing, and social media marketing services. Transform your digital presence today.",
  keywords: [
    "web development",
    "SEO services",
    "digital marketing",
    "video editing",
    "social media marketing",
    "web design",
    "e-commerce development",
    "brand strategy",
    "mobile app development",
    "digital agency",
    "Pakistan web development",
    "Karachi digital agency"
  ],
  authors: [
    { 
      name: "Versenext", 
      url: "https://versenext.com" 
    }
  ],
  creator: "Versenext Team",
  publisher: "Versenext Digital Agency",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://versenext.com"),
  alternates: {
    canonical: "/",
    languages: {
      'en-US': '/en-US',
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.png",
  },
  openGraph: {
    title: "Versenext - Digital Agency | Web Development & Digital Marketing",
    description: "Transform your digital presence with Versenext's comprehensive web development, SEO, and digital marketing services.",
    url: "https://versenext.com",
    siteName: "Versenext",
    images: [
      {
        url: "/favicon.png",
        width: 1200,
        height: 630,
        alt: "Versenext Digital Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Versenext - Digital Agency",
    description: "Web development, SEO, digital marketing, video editing, social media marketing",
    images: ["/favicon.png"],
    creator: "@versenext",
    site: "@versenext",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
    other: {
      me: ["contact@versenext.com"],
    },
  },
  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" }
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/favicon-512.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        
        {/* Structured Data / Schema.org */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Versenext",
              "alternateName": "Versenext Digital Agency",
              "url": "https://versenext.com",
              "logo": "https://versenext.com/favicon-192.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": ["English", "Urdu"]
              },
              "sameAs": [
                "https://www.facebook.com/versenext",
                "https://twitter.com/versenext",
                "https://www.linkedin.com/company/versenext",
                "https://www.instagram.com/versenext"
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "D Ground",
                "addressLocality": "Faisalabad",
                "addressRegion": "Punjab",
                "postalCode": "38000",
                "addressCountry": "PK"
              },
              "description": "Versenext is a full-service digital agency specializing in web development, SEO, digital marketing, video editing, and social media marketing.",
              "foundingDate": "2025",
              "email": "contact@versenext.com",
              "areaServed": "Worldwide"
            })
          }}
        />
        
        {/* Additional Schema for Service */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Digital Agency Services",
              "provider": {
                "@type": "Organization",
                "name": "Versenext"
              },
              "description": "Comprehensive digital solutions including web development, SEO, digital marketing, and video production.",
              "areaServed": {
                "@type": "Country",
                "name": "Worldwide"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Digital Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Web Development"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "SEO Optimization"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Digital Marketing"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Video Production"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} bg-white text-[#334155] antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXX"
            height="0" 
            width="0" 
            style={{display: 'none', visibility: 'hidden'}}
          />
        </noscript>
        
        <Navbar />
        <main className="pt-24" id="main-content">
          {children}
        </main>
        <Footer />
        
        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://versenext.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Services",
                  "item": "https://versenext.com/services"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Portfolio",
                  "item": "https://versenext.com/portfolio"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "About",
                  "item": "https://versenext.com/about"
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "name": "Contact",
                  "item": "https://versenext.com/contact"
                }
              ]
            })
          }}
        />
        
        {/* Performance Monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
              
              if ('performance' in window) {
                window.addEventListener('load', function() {
                  setTimeout(function() {
                    const timing = performance.timing;
                    const pageLoadTime = timing.loadEventEnd - timing.navigationStart;
                    
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'timing_complete', {
                        'name': 'page_load',
                        'value': pageLoadTime,
                        'event_category': 'Load Time'
                      });
                    }
                  }, 0);
                });
              }
            `
          }}
        />
      </body>
    </html>
  );
}