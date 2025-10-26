import '@ant-design/v5-patch-for-react-19';

import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "../globals.css";
import React, { ReactNode } from 'react'
import HolyLoader from 'holy-loader';
import { SearchProvider } from '@/app/buyer/contexts/SearchContext';
import { WalletProvider } from '@/app/buyer/contexts/WalletContext';

import { ApolloWrapper } from '@/utils/providers'
import ScrollToTop from "@/app/buyer/components/ui/scroll-to-top";
import { AntdRegistry } from '@ant-design/nextjs-registry'

const montserrat = Montserrat({
  subsets: ['cyrillic-ext'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['400', '500', '700'],
});
const inter = Inter({
  subsets: ['cyrillic-ext'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: "Торгоны зам",
  description: "Дуудлага худалдааны платформ",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode; }>) {
  return (
    <html lang="mn">
    <body
      className={ `${ montserrat.variable } ${ inter.variable } antialiased` }
    >
    <HolyLoader color="#FF4405"/>

    <AntdRegistry>
      <ApolloWrapper>
        <SearchProvider>
          <WalletProvider>
            { children }
            <ScrollToTop/>
          </WalletProvider>
        </SearchProvider>
      </ApolloWrapper>
    </AntdRegistry>
    </body>
    </html>
  );
}