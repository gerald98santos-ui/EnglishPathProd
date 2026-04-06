import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EnglishPath – Master English from A1 to C1',
  description: 'Interactive English lessons for every level. Go from beginner A1 to advanced C1 with structured lessons, quizzes, and exercises.',
  keywords: 'English learning, ESL, A1, B1, C1, interactive lessons, grammar, vocabulary',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
