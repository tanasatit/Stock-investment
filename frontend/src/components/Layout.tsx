import { ReactNode } from 'react';
import Head from 'next/head';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <Head>
        <title>Stock Recommend</title>
        <meta name="description" content="Real-time stock trends and AI-powered recommendations" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar />
        {children}
      </div>
    </>
  );
}
