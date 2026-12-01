import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";


import "./globals.css";

export const metadata: Metadata = {
  title: "Alexander Arslan Portfolio",
  description: "Modern & Minimal FoldingPortfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* <link rel="icon" href="/jsm-logo.png" sizes="any" /> */}
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && (
          <GoogleAnalytics gaId="G-5XLLKDPNTG" />
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-W9MN8NJD');
            `,
          }}
        />
      </body>
    </html>
  );
}
