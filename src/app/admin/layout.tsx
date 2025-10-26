'use client';

import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import React, { ReactNode, useContext, useEffect, useState } from 'react'
import HolyLoader from 'holy-loader';

import { useAuth, UserContext } from '@/utils/providers'
import { notification } from 'antd'
import { useRouter } from 'next/navigation'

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

export default function RootLayout({ children }: Readonly<{ children: ReactNode; }>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useContext(UserContext);
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      if (!HasRegionRole(user)) {
        notification.open({ message: t`You don't have permission to access this page`, type: 'warning' });
      }
    }
  }, [logout, router, user]);

  return (
    <html lang="mn">
    <body
      className={ `${ montserrat.variable } ${ inter.variable } antialiased` }
    >
    <HolyLoader color="#FF4405"/>
    <HeroUIProvider>
      <div className="dark:bg-boxdark-2 dark:text-bodydark">
        <div className="flex h-screen overflow-hidden">
          <Sidebar sidebarOpen={ sidebarOpen } setSidebarOpen={ setSidebarOpen }/>

          {/* <!-- ===== Content Area Start ===== --> */ }
          <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
            <Header sidebarOpen={ sidebarOpen } setSidebarOpen={ setSidebarOpen }/>

            <main>
              <div className="mx-auto p-4">{ children }</div>
            </main>
          </div>
        </div>
      </div>
    </HeroUIProvider>
    </body>
    </html>
  );
}