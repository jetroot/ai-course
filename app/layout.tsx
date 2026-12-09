import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'IA Academy | 100% Remote Live AI Training Courses',
  description: '100% Remote live artificial intelligence training. Practical courses in AI Development and AI Tools with recorded sessions and community support.',
  openGraph: {
    title: 'IA Academy | 100% Remote Live AI Training Courses',
    description: '100% Remote live artificial intelligence training. Practical courses in AI Development and AI Tools with recorded sessions and community support.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IA Academy | 100% Remote Live AI Training Courses',
    description: '100% Remote live artificial intelligence training. Practical courses in AI Development and AI Tools with recorded sessions and community support.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
