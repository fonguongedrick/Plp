import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'Property Listing Portal - Find Your Dream Property',
  description: 'Discover hotels, houses, and land with seamless property listing, booking, and discovery. Your trusted bridge for property transactions.',
  keywords: 'property, real estate, hotels, houses, land, booking, listing',
  authors: [{ name: 'Property Listing Portal' }],
  openGraph: {
    title: 'Property Listing Portal',
    description: 'Find your dream property with our comprehensive listing platform',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-urbanist antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}