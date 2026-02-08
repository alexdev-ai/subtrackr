import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubTrackr - Stop Paying for Subscriptions You Forgot About",
  description: "Track all your subscriptions in one place. Get alerts before renewal. Save hundreds per year by canceling what you don't use.",
  keywords: ["subscription tracker", "subscription manager", "cancel subscriptions", "save money", "recurring payments"],
  openGraph: {
    title: "SubTrackr - Stop Paying for Subscriptions You Forgot About",
    description: "The average person wastes $200+/month on unused subscriptions. Track yours in 2 minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
