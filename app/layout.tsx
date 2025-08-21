import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Suspense, lazy } from "react"
import Navigation from "@/components/navigation"
import { Web3Provider } from "@/components/web3-provider"
import SplineProvider from "@/components/spline-provider"

// Lazy load heavy components
const AIVoiceAssistant = lazy(() => import("@/components/ai-voice-assistant"))
const PerformanceMonitor = lazy(() => import("@/components/performance-monitor"))
const RoutePreloader = lazy(() => import("@/components/route-preloader"))

// Loading fallbacks
function AIVoiceAssistantSkeleton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="w-12 h-12 bg-[#328CC1]/20 rounded-full animate-pulse"></div>
    </div>
  )
}

function NavigationSkeleton() {
  return (
    <div className="border-b border-[#328CC1]/20 bg-black/20 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-[#328CC1] to-[#145214] rounded-lg animate-pulse"></div>
            <div className="hidden sm:block">
              <div className="h-5 w-24 bg-gray-600 rounded animate-pulse"></div>
              <div className="h-3 w-32 bg-gray-700 rounded animate-pulse mt-1"></div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-8 w-20 bg-gray-600 rounded animate-pulse"></div>
            <div className="h-8 w-24 bg-gray-600 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: {
    default: "EcoChain - Climate Action Platform",
    template: "%s | EcoChain - Climate Action Platform"
  },
  description: "Join the world's leading Web3-powered climate action and environmental monitoring platform. Unite stakeholders, monitor environmental changes, and fund projects through blockchain technology.",
  keywords: ["climate action", "blockchain", "environmental monitoring", "Web3", "sustainability", "carbon credits", "environmental data", "climate projects"],
  authors: [{ name: "EcoChain Team" }],
  creator: "EcoChain",
  publisher: "EcoChain",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ecocollab.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ecocollab.app',
    title: 'EcoChain - Climate Action Platform',
    description: 'Join the world\'s leading Web3-powered climate action and environmental monitoring platform.',
    siteName: 'EcoChain',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'EcoChain - Climate Action Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoChain - Climate Action Platform',
    description: 'Join the world\'s leading Web3-powered climate action and environmental monitoring platform.',
    creator: '@EcoChain',
    images: ['/twitter-image.jpg'],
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
    google: 'google-site-verification-code',
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark antialiased scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preload" href="/hero-bg.webp" as="image" />
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
/* Performance optimizations */
* {
  scroll-behavior: smooth;
}
body {
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
/* Reduce motion for accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "EcoChain",
              "description": "Web3-powered climate action and environmental monitoring platform",
              "url": "https://ecocollab.app",
              "logo": "https://ecocollab.app/logo.png",
              "sameAs": [
                "https://twitter.com/EcoChain",
                "https://github.com/ecocollab",
              ],
            }),
          }}
        />
      </head>
      <body className="bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white overflow-x-hidden">
        <SplineProvider>
          <Web3Provider>
            <Suspense fallback={<NavigationSkeleton />}>
              <Navigation />
            </Suspense>
            {children}
            <Suspense fallback={<AIVoiceAssistantSkeleton />}>
              <AIVoiceAssistant />
            </Suspense>
            <Suspense fallback={null}>
              <PerformanceMonitor />
            </Suspense>
            <Suspense fallback={null}>
              <RoutePreloader />
            </Suspense>
          </Web3Provider>
        </SplineProvider>
        {/* Optimized resource preloading */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                // Optimized preloading
                const observer = new IntersectionObserver((entries) => {
                  entries.forEach(entry => {
                    if (entry.isIntersecting) {
                      const img = entry.target;
                      const src = img.dataset.src;
                      if (src) {
                        img.src = src;
                        img.classList.remove('opacity-0');
                        observer.unobserve(img);
                      }
                    }
                  });
                });
                
                // Preload next page resources on hover
                document.addEventListener('mouseover', (e) => {
                  if (e.target.tagName === 'A' || e.target.closest('a')) {
                    const link = e.target.tagName === 'A' ? e.target : e.target.closest('a');
                    if (link.href && link.origin === location.origin) {
                      const prefetchLink = document.createElement('link');
                      prefetchLink.rel = 'prefetch';
                      prefetchLink.href = link.href;
                      document.head.appendChild(prefetchLink);
                    }
                  }
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
}
