import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vida Operations Control Center',
  description: 'Real-time content operations dashboard for the Vida Brain 8-agent fleet',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-cream">
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
