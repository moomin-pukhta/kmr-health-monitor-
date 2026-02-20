import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kashmir Health Monitor | Disease Surveillance Dashboard',
  description: 'Real-time disease surveillance and public health monitoring system for Jammu & Kashmir',
  keywords: ['healthcare', 'disease monitoring', 'Kashmir', 'public health', 'epidemiology', 'health dashboard'],
  authors: [{ name: 'Healthcare Analytics Team' }],
  openGraph: {
    title: 'Kashmir Health Monitor',
    description: 'Advanced disease surveillance for public health',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏥</text></svg>" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
