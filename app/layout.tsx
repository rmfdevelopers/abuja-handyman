import { Space_Grotesk, DM_Sans } from 'next/font/google';
import './globals.css';

const headingFont = Space_Grotesk({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['400', '700']
});

const bodyFont = DM_Sans({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['400', '500', '700']
});

export const metadata = {
  title: 'Abuja Handyman | Premium Renovation & Facility Management',
  description: 'High-end construction finishing and professional facility management in Abuja.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}