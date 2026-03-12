import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EOS | Web3 at the Speed of Experience",
  description: "Powering seamless experiences and real-time connections.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-general">
        {children}
      </body>
    </html>
  );
}
