import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-BNT4ZK56GH";

export const metadata: Metadata = {
  title: "momo-kiji - CUDA for Apple Neural Engine",
  description: "Open-source SDK that enables developers to harness Apple Neural Engine the way CUDA enabled NVIDIA GPU development.",
  keywords: "Apple Neural Engine, ANE, SDK, machine learning, Apple Silicon, ML framework, neural network, AI development",
  authors: [{ name: "ReillyDesignStudio" }],
  openGraph: {
    title: "momo-kiji - CUDA for Apple Neural Engine",
    description: "Open-source SDK that enables developers to harness Apple Neural Engine",
    url: "https://momo-kiji.dev",
    siteName: "momo-kiji",
    images: [
      {
        url: "https://momo-kiji.dev/og-image.png",
        width: 1200,
        height: 630,
        alt: "momo-kiji - CUDA for Apple Neural Engine",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "momo-kiji - CUDA for Apple Neural Engine",
    description: "Open-source SDK that enables developers to harness Apple Neural Engine",
    images: ["https://momo-kiji.dev/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}