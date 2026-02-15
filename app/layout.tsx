import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// 🔥 Next.js 14+ Viewport API
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
};

// 🔥 Optimized SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"), // 🔥 change when deploying

  title: {
    default: "SmartMark | Secure Bookmarks",
    template: "%s | SmartMark",
  },

  description:
    "SmartMark helps you securely manage, organize, and sync your bookmarks in real-time across devices.",

  keywords: [
    "bookmark manager",
    "secure bookmarks",
    "nextjs app",
    "supabase auth",
    "google oauth",
    "real-time sync",
  ],

  authors: [{ name: "SmartMark Team" }],
  creator: "SmartMark",
  publisher: "SmartMark",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "SmartMark | Secure Bookmarks",
    description:
      "Organize your digital library securely with real-time sync and Google authentication.",
    url: "https://yourdomain.com",
    siteName: "SmartMark",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SmartMark Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SmartMark | Secure Bookmarks",
    description:
      "Securely manage and sync your bookmarks across devices.",
    images: ["/og-image.png"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent dark mode flicker properly by injecting script in <head> */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
                  if (theme === 'dark' || (!theme && darkQuery.matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>

      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
