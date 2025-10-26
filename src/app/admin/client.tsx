'use client';
import React, { useContext, useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { notification } from 'antd';

import { useRouter } from '@/components/navigation';
import Header from '@/components/template/Header';
import Sidebar from '@/components/template/Sidebar';
import { useAuth, UserContext } from '@/utils/providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
    <div className="dark:bg-boxdark-2 dark:text-bodydark">
      <div className="flex h-screen overflow-hidden">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
          {/* <!-- ===== Header Start ===== --> */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            {/*<div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">{children}</div>*/}
            <div className="mx-auto p-4">{children}</div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
    </div>
  );
}
