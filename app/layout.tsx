import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Car Listings | Find Your Next Car',
  description: 'Browse our extensive catalog of cars. Find the perfect car for you.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
