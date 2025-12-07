import type { Metadata } from "next";
import "./globals.css"

export const metadata: Metadata = {
  title: "Canvas",
  description: "NYIG Canvas App",
  authors: [{ name: "Ryan Li", url: "https://github.com/liryan1" }],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
    shortcut: ["/icon.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
