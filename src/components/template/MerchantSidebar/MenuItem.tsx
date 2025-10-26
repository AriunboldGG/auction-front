import React from 'react';

import Link from '@/components/link';
import { usePathname } from '@/components/navigation';

type MenuItemProps = {
  href: string;
  icon: React.ReactNode;
  name: string;
  itemClass?: string;
};

export default function MenuItem({ menuItem }: { menuItem: MenuItemProps }) {
  const pathname = usePathname();
  let isActiveTab = pathname === menuItem.href;

  if (menuItem.href.includes('/sales') && pathname.includes('/sales/details')) isActiveTab = true;
  if (menuItem.href.includes('/settlements') && pathname.includes('/settlements/details')) isActiveTab = true;
  if (menuItem.href.includes('/merchant-profile') && pathname.includes('/merchant-profile')) isActiveTab = true;
  if (menuItem.href.includes('/requests') && pathname.includes('/requests/info-changes')) isActiveTab = true;
  if (menuItem.href.includes('/disputes') && pathname.includes('/disputes/details')) isActiveTab = true;
  if (menuItem.href.includes('/disputes') && pathname.includes('/disputes/request-detail')) isActiveTab = true;

  return (
    <li className={`lg:mr-2' relative mx-1 rounded-md ${isActiveTab ? 'bg-[#E6F4FF]' : 'bg-white'} ${menuItem.itemClass || ''}`}>
      <Link
        href={menuItem.href}
        className="group relative flex items-center justify-between gap-2.5 rounded-md px-5 py-3 font-medium text-body duration-300 ease-in-out"
      >
        <div className={`flex items-center gap-2.5 ${isActiveTab ? 'text-brandBlue' : 'text-black'}`}>
          {menuItem.icon}
          {menuItem.name}
        </div>
      </Link>
    </li>
  );
}
