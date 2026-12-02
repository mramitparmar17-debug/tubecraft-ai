import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'TubeCraft AI — YouTube SEO & Thumbnail Studio', description: 'Create YouTube SEO packages and AI thumbnail concepts in one workspace.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
