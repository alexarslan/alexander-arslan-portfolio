import type { Metadata } from "next";

// @ts-expect-error CSS side-effect imports are handled by Next.js.
import "./globals.css";
import { ThemeProvider } from "./provider";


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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
