import type { Metadata } from 'next';
import './globals.css';
import './sections.css';
import './motion.css';
import Motion from '@/components/Motion';

export const metadata: Metadata = {
  title: 'Frontend Developer Portfolio',
  description: 'Portfolio of a frontend developer.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin=''
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Anton&family=Bonheur+Royale&family=Montserrat:wght@400;500;600;700&family=Poppins:wght@400;500;600&display=swap'
          rel='stylesheet'
        />
      </head>
      <body>
        {children}
        <Motion />{' '}
      </body>
    </html>
  );
}
