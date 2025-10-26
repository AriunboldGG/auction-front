'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaBell } from 'react-icons/fa6';
import { i18n } from '@lingui/core';

import Link from '@/components/link';
import { useNotificationsQuery } from '@/gql/query/notification/notifications.generated';

const DropdownNotification = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifying, setNotifying] = useState(true);

  const trigger = useRef<HTMLAnchorElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);

  const { data, loading } = useNotificationsQuery({
    variables: { first: 10 },
    skip: !isOpen,
  });

  const clickHandler = useCallback(({ target }: MouseEvent) => {
    const div = target as HTMLDivElement;
    if (!isOpen || dropdown.current?.contains(div) || trigger.current?.contains(div)) return;
    setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const keyHandler = useCallback(({ keyCode }: KeyboardEvent) => {
    if (!isOpen || keyCode !== 27) return;
    setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.addEventListener('click', clickHandler);
    document.addEventListener('keydown', keyHandler);

    return () => {
      document.removeEventListener('click', clickHandler);
      document.removeEventListener('keydown', keyHandler);
    };
  });

  return (
    <li className="relative">
      <Link
        ref={trigger}
        onClick={(e) => {
          setNotifying(false);
          setIsOpen(!isOpen);
          e.preventDefault();
        }}
        href="#"
        className="relative flex h-8.5 w-8.5 items-center justify-center rounded-full border-[0.5px] border-stroke bg-gray hover:text-primary dark:border-strokedark dark:bg-meta-4 dark:text-white"
      >
        <span className={`absolute -top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-meta-1 ${notifying ? 'inline' : 'hidden'}`}>
          <span className="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-meta-1 opacity-75"></span>
        </span>
        <FaBell className="fill-primary" />
      </Link>

      <div
        ref={dropdown}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        className={`absolute -right-27 mt-2.5 flex h-auto w-75 flex-col rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark sm:right-0 sm:w-80 ${
          isOpen ? 'block' : 'hidden'
        }`}
      >
        <div className="px-4.5 py-3">
          <h5 className="text-sm font-medium text-bodydark2">Notification</h5>
        </div>

        {loading && (
          <div className="flex h-20 items-center justify-center">
            <span className="animate-spin"></span>
          </div>
        )}

        <ul className="flex h-auto flex-col overflow-y-auto">
          {data?.notifications?.nodes?.map((notification) => (
            <li key={notification.id}>
              <Link
                className="flex flex-col gap-2.5 border-t border-stroke px-4.5 py-3 hover:bg-gray-2 dark:border-strokedark dark:hover:bg-meta-4"
                href={notification.webUrl!}
              >
                <p className="text-sm">
                  <span className="text-black dark:text-white">{notification.title}</span> {notification.message}
                </p>
                <p className="text-xs">{i18n.date(notification.createdAt)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export default DropdownNotification;
