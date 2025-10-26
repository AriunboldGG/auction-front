'use client';
import React, { useContext, useEffect, useRef, useState } from 'react';
import Avatar from 'react-avatar';
import { FaUser } from 'react-icons/fa6';
import { RxExit } from 'react-icons/rx';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';
import Image from 'next/image';

import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import { useAuth, UserContext } from '@/utils/providers';

const DropdownUser = () => {
  const { trigger, setDropdownOpen, dropdownOpen, dropdown } = useDropdownState();
  const router = useRouter();

  const { logout } = useAuth();
  const { user } = useContext(UserContext);
  return (
    <div className="relative">
      <Link ref={trigger} onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-4" href="#">
        <span className="hidden text-right lg:block">
          <span className="block text-sm font-medium text-black dark:text-white">
            {user?.firstName} {user?.lastName}
          </span>
          <span className="block text-xs">{user?.email || user?.username}</span>
          {/* Render merchant user's role */}
          <span></span>
        </span>

        <span className="h-9 w-9 rounded-full">
          {user?.avatar?.url ? (
            <Image
              src={user?.avatar?.url ? user?.avatar?.url : ''}
              width={36}
              height={36}
              alt={user?.fullName || ''}
              className="h-9 w-9 overflow-hidden rounded-full object-cover object-center"
            />
          ) : (
            <Avatar color="#818386" name={user?.fullName} size="36" round textSizeRatio={3} />
          )}
        </span>

        <svg
          className="hidden fill-current sm:block"
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.410765 0.910734C0.736202 0.585297 1.26384 0.585297 1.58928 0.910734L6.00002 5.32148L10.4108 0.910734C10.7362 0.585297 11.2638 0.585297 11.5893 0.910734C11.9147 1.23617 11.9147 1.76381 11.5893 2.08924L6.58928 7.08924C6.26384 7.41468 5.7362 7.41468 5.41077 7.08924L0.410765 2.08924C0.0853277 1.76381 0.0853277 1.23617 0.410765 0.910734Z"
            fill=""
          />
        </svg>
      </Link>

      {/* <!-- Dropdown Start --> */}
      <div
        ref={dropdown}
        onFocus={() => setDropdownOpen(true)}
        onBlur={() => setDropdownOpen(false)}
        className={`absolute right-0 mt-5.5 flex w-62.5 flex-col rounded-2xl border border-stroke bg-white text-darkgray shadow-default dark:border-strokedark dark:bg-boxdark ${
          dropdownOpen ? 'block' : 'hidden'
        }`}
      >
        <ul className="flex flex-col px-6 pt-6 dark:border-strokedark">
          <li>
            <Button
              type="link"
              onClick={() => router.push('/merchant-web/profile')}
              className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
            >
              <FaUser className="h-5 w-5" />
              {t`Go to my account`}
            </Button>
          </li>
        </ul>
        <button
          onClick={logout}
          className="flex items-center gap-3.5 px-6 py-4 text-sm font-medium duration-300 ease-in-out hover:text-primary lg:text-base"
        >
          <RxExit className="h-6 w-6" />
          {t`Log out`}
        </button>
      </div>
      {/* <!-- Dropdown End --> */}
    </div>
  );
};

function useDropdownState() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const trigger = useRef<HTMLAnchorElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!dropdown.current) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (
        !dropdownOpen ||
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        dropdown.current.contains(target as any) ||
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        trigger.current?.contains(target as any)
      )
        return;
      setDropdownOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }: KeyboardEvent) => {
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  return { dropdownOpen, setDropdownOpen, trigger, dropdown };
}

export default DropdownUser;
