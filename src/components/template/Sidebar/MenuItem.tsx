import React, { useContext } from 'react';
import { IoChevronDown } from 'react-icons/io5';

import Link from '@/components/link';
import { usePathname } from '@/components/navigation';
import { MeQuery } from '@/gql/query/me.generated';
import { HasPermissionByRoleName, IsAdmin } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

export type MenuItemProps = {
  href: string;
  icon?: React.ReactNode;
  name: string;
  roles?: string[];
  nodes?: MenuItemProps[];
};

export default function MenuItem({ menuItem }: { menuItem: MenuItemProps }) {
  const pathname = usePathname();

  const isActiveTab = pathname === menuItem?.href.split('?')[0];
  const { user } = useContext(UserContext);
  if (showMenu(menuItem, user!)) {
    return (
      <li className={`lg:mr-6' relative mr-4 rounded-r-full ${isActiveTab ? 'bg-[#0055FF]' : ''} `}>
        {menuItem.nodes && menuItem.nodes.length > 0 && (
          <input type="checkbox" className="peer absolute inset-x-0 top-0 z-1 h-10 w-full cursor-pointer opacity-0" />
        )}
        <Link
          href={menuItem.href}
          className={`group relative flex items-center justify-between gap-2.5 rounded-sm px-4 py-2 font-medium text-body duration-300 ease-in-out ${
            pathname.includes('calendar') && 'dark bg-gray dark:bg-meta-4'
          }`}
        >
          <div className={`flex items-center gap-2.5 dark:text-white ${isActiveTab ? 'text-white' : 'text-black'}`}>
            {menuItem.icon}
            {menuItem.name}
          </div>
        </Link>
        {menuItem.nodes && menuItem.nodes.length > 0 && (
          <IoChevronDown className="absolute right-2 top-3 fill-current transition-all duration-300 peer-checked:rotate-180" />
        )}

        {menuItem.nodes && menuItem.nodes.length > 0 && menuItem.nodes.length > 0 && (
          <ul className="ml-7 max-h-0 overflow-hidden transition-all duration-300 peer-checked:max-h-64">
            {menuItem.nodes.map((child, cIndex) => {
              if (showSub(child, user!)) {
                return (
                  <li key={cIndex}>
                    <Link
                      href={child.href}
                      className={`group relative flex items-center justify-between gap-2.5 rounded-sm px-4 py-2 font-medium text-body duration-300 ease-in-out hover:rounded-sm hover:bg-gray-2 dark:hover:bg-meta-4 ${
                        pathname.includes('calendar') && 'bg-graydark dark:bg-meta-4'
                      }`}
                    >
                      {child.name}
                    </Link>
                  </li>
                );
              }
            })}
          </ul>
        )}
      </li>
    );
  }
}

function showMenu(item: MenuItemProps, user: NonNullable<MeQuery['me']>): boolean {
  if (IsAdmin(user)) return true;
  let show = false;
  if (item.nodes && item.nodes?.length > 0) {
    item.nodes.map((child) => {
      if (child.roles && child.roles?.length > 0) {
        if (HasPermissionByRoleName(user, child.roles)) show = true;
      }
    });
  } else if (item.roles && item.roles?.length > 0) {
    if (HasPermissionByRoleName(user, item.roles)) show = true;
  }
  return show;
}

function showSub(item: NonNullable<MenuItemProps['nodes']>[0], user: NonNullable<MeQuery['me']>): boolean {
  if (IsAdmin(user)) return true;
  let show = false;
  if (item.roles && item.roles?.length > 0) {
    if (HasPermissionByRoleName(user, item.roles)) show = true;
  }
  return show;
}
