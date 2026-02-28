import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rareflex — AI-Powered Customer Assistant',
  description: 'Automate your customer messaging, respond instantly on any platform, and handle digital tasks 24/7.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="facebook-domain-verification" content="566asb41rn8aswdgbwqjktcctvhp4a" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
