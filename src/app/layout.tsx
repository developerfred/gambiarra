import type { Metadata } from "next";

import './globals.css';
import ContextProvider from '@/context'

export const metadata: Metadata = {
  title: 'Gambiarra Finance',
  description: 'Farm GAMB tokens with LP staking', 
  icons: ['https://avatars.githubusercontent.com/u/57037080?v=4']
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body>
        <ContextProvider>{children}</ContextProvider>
      </body>
    </html>
  );
}
