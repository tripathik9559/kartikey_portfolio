import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kartikey Kumar Tripathi — Aspiring Data Analyst',
  description:
    'Data analyst portfolio: Python, SQL, data cleaning, analysis and visualisation projects.',
  keywords: ['Kartikey Kumar Tripathi', 'Data Analyst', 'Data Analysis', 'SQL', 'Python', 'Pandas', 'Portfolio'],
  authors: [{ name: 'Kartikey Kumar Tripathi' }],
  openGraph: {
    title: 'Kartikey Kumar Tripathi — Aspiring Data Analyst',
    description: 'Data analyst portfolio: Python, SQL, data cleaning, analysis and visualisation projects.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-outfit antialiased">
        {children}
      </body>
    </html>
  );
}
