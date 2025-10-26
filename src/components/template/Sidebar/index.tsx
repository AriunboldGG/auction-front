'use client';
import React, { useContext, useEffect, useRef } from 'react';
import { FaBitcoin, FaDatabase, FaFileImage, FaHandshake, FaPiggyBank } from 'react-icons/fa';
import {
  FaChartLine,
  FaFileInvoiceDollar,
  FaList,
  FaMoneyBill,
  FaMoneyBillTransfer,
  FaPaypal,
  FaRegCreditCard,
  FaSliders,
  FaUserSecret,
  FaUserShield,
} from 'react-icons/fa6';
import { GrHelpBook } from 'react-icons/gr';
import { IoBusinessOutline, IoPeople, IoStorefrontOutline } from 'react-icons/io5';
import { TbTransactionDollar } from 'react-icons/tb';
import { t } from '@lingui/core/macro';

import ArrowLeftIcon from '@/assets/icons/arrow-left.svg';
import Link from '@/components/link';
import { MeQuery } from '@/gql/query/me.generated';
import { HasPermissionByRoleName, IsAdmin } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../permissions_enum';
import MenuItem from './MenuItem';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const { user } = useContext(UserContext);

  const trigger = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLDivElement>(null);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!sidebar.current || !trigger.current) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (!sidebarOpen || sidebar.current.contains(target as any) || trigger.current.contains(target as any)) return;
      setSidebarOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }: KeyboardEvent) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  return (
    <aside
      ref={sidebar}
      className={`absolute left-0 top-0 z-1 flex h-screen w-72.5 flex-col overflow-y-hidden bg-white shadow-1 duration-300 ease-linear dark:bg-boxdark lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* <!-- SIDEBAR HEADER --> */}
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <Link href="/">
          <svg fill="none" viewBox="0 0 278 52" width="232" xmlns="http://www.w3.org/2000/svg">
            <clipPath id="a">
              <path d="m0 0h277.538v51.9723h-277.538z" />
            </clipPath>
            <g clipPath="url(#a)">
              <g fill="currentColor" className="fill-[#1a1a1a] dark:fill-[#f2f6ff]">
                <path d="m88.4115 12.4677c3.3532 0 6.0519.7067 8.0945 2.1213 2.0439 1.4147 3.2226 3.432 3.537 6.0519h-5.501c-.3146-1.1533-1.0213-2.0253-2.1213-2.6199-1.0999-.5934-2.5759-.8907-4.4265-.8907-1.7813 0-3.144.2533-4.0866.76-.9427.5067-1.4147 1.232-1.4147 2.1746 0 .8387.4187 1.4853 1.2573 1.9387.8387.4546 2.7066.8733 5.6053 1.2573 2.0959.28 3.6492.5426 4.6639.7866 1.0119.2453 1.9039.5427 2.6719.8907 1.292.5946 2.2533 1.3799 2.8813 2.3572.6294.9787.9424 2.1667.9424 3.5626 0 2.5853-1.1184 4.6546-3.353 6.2092-2.236 1.5547-5.1693 2.332-8.8025 2.332-3.4933 0-6.2786-.724-8.3572-2.1746-2.0786-1.4493-3.2933-3.5533-3.6412-6.3132h5.6065c.4187 1.3279 1.1613 2.3053 2.2266 2.9346s2.5586.9426 4.4799.9426 3.4226-.296 4.5053-.8906c1.0813-.5933 1.6239-1.4147 1.6239-2.4626 0-.872-.4373-1.5533-1.3093-2.044-.8733-.4893-2.7772-.9253-5.7105-1.3093-2.096-.244-3.6413-.4893-4.6372-.7333-.9947-.244-1.86-.524-2.5933-.8387-1.292-.5933-2.2533-1.3706-2.8813-2.3319-.6293-.96-.9427-2.1213-.9427-3.484 0-2.5146 1.048-4.5145 3.144-5.9985 2.0959-1.484 4.9412-2.2266 8.5398-2.2266z" />
                <path d="m115.576 33.898v5.0825h-2.934c-2.619 0-4.488-.5759-5.607-1.7293-1.119-1.1519-1.676-3.0906-1.676-5.8158v-13.4651h-3.614v-4.9772h3.614v-6.49724h5.712v6.49724h4.453v4.9772h-4.453v12.5224c0 1.328.227 2.2266.681 2.6986s1.275.7067 2.463.7067h1.363z" />
                <path d="m130.273 12.4677c3.842 0 7.073 1.292 9.692 3.8773 2.62 2.5853 3.929 5.7812 3.929 9.5878s-1.309 7.0039-3.929 9.5878c-2.619 2.5853-5.85 3.8773-9.692 3.8773-3.841 0-7.073-1.292-9.693-3.8773-2.62-2.5839-3.929-5.7812-3.929-9.5878s1.309-7.0025 3.929-9.5878c2.619-2.5839 5.849-3.8773 9.693-3.8773zm-7.86 13.4651c0 2.3053.76 4.2439 2.279 5.8159 1.52 1.572 3.38 2.3573 5.58 2.3573 2.165 0 4.016-.7947 5.553-2.384 1.536-1.5893 2.305-3.5186 2.305-5.7892s-.769-4.1999-2.305-5.7892c-1.537-1.5893-3.389-2.384-5.553-2.384-2.201 0-4.061.7854-5.58 2.3573-1.519 1.572-2.279 3.5106-2.279 5.8159z" />
                <path d="m153.269 23.3142v15.6663h-5.712v-25.9888h5.553v2.62c.664-1.0133 1.484-1.7893 2.463-2.332.977-.5413 2.077-.812 3.3-.812.804 0 1.545.1054 2.226.3147.682.2093 1.231.5067 1.651.8907l-2.881 5.0292c-.386-.244-.778-.4187-1.179-.524s-.795-.1573-1.179-.1573c-1.328 0-2.366.48-3.117 1.4413-.752.9613-1.127 2.2439-1.127 3.8506z" />
                <path d="m188.649 25.9861c0 .4187-.009.7334-.026.9427-.018.2093-.044.4026-.079.576h-20.801c.244 2.0959 1.048 3.7639 2.411 5.0039 1.362 1.24 3.073 1.8599 5.134 1.8599 1.502 0 2.847-.332 4.035-.9959 1.188-.6627 2.131-1.6067 2.829-2.8293h6.025c-.873 2.7239-2.47 4.8812-4.793 6.4705-2.324 1.5893-5.056 2.384-8.2 2.384-3.948 0-7.161-1.248-9.639-3.7466-2.482-2.4973-3.72-5.7186-3.72-9.6665 0-3.9119 1.274-7.1425 3.825-9.6931 2.549-2.5493 5.781-3.8253 9.693-3.8253 3.843 0 7.021 1.276 9.536 3.8253 2.514 2.5506 3.772 5.7812 3.772 9.6931zm-13.413-8.4878c-1.886 0-3.502.5587-4.846 1.676-1.345 1.1186-2.209 2.6199-2.593 4.5052h14.722c-.245-1.8506-1.048-3.3439-2.411-4.4799-1.362-1.1346-2.986-1.7026-4.873-1.7026z" />
                <path d="m198.044 35.5739v13.0464h-5.712v-35.6286h5.553v3.6146c1.083-1.3266 2.375-2.3493 3.878-3.0652 1.501-.716 3.125-1.0747 4.873-1.0747 3.632 0 6.68 1.292 9.142 3.8773 2.463 2.5853 3.693 5.7639 3.693 9.5358 0 3.8079-1.257 7.0118-3.773 9.6144-2.514 2.6027-5.589 3.904-9.221 3.904-1.712 0-3.284-.3227-4.716-.9693-1.432-.6467-2.672-1.5987-3.72-2.856zm-.105-9.6411c0 2.3053.768 4.2533 2.305 5.8426s3.405 2.3839 5.606 2.3839c2.202 0 4.06-.7946 5.58-2.3839s2.28-3.536 2.28-5.8426-.76-4.2519-2.28-5.8412-3.38-2.384-5.58-2.384-4.069.7947-5.606 2.384-2.305 3.5359-2.305 5.8412z" />
                <path d="m248.814 12.9917v25.9875h-5.555v-3.7199c-1.083 1.328-2.384 2.3493-3.903 3.0653-1.518.7159-3.153 1.0746-4.899 1.0746-3.668 0-6.715-1.2746-9.143-3.8253-2.428-2.5492-3.641-5.7638-3.641-9.6411 0-3.8066 1.248-7.0025 3.745-9.5878 2.497-2.5839 5.563-3.8773 9.196-3.8773 1.711 0 3.309.3494 4.793 1.048 1.484.6987 2.768 1.712 3.851 3.0386v-3.5626h5.554zm-21.431 12.9411c0 2.3053.768 4.2533 2.306 5.8426 1.536 1.5893 3.405 2.3839 5.606 2.3839 2.235 0 4.104-.7866 5.605-2.3573 1.502-1.5719 2.254-3.5279 2.254-5.8679 0-2.3399-.752-4.2959-2.254-5.8678-1.502-1.572-3.37-2.3573-5.605-2.3573-2.201 0-4.07.7946-5.606 2.3839-1.538 1.5893-2.306 3.536-2.306 5.8412z" />
                <path d="m262.236 47.1537c-.699.4893-1.503.856-2.411 1.1-.909.244-1.99.3666-3.248.3666h-1.938v-5.0825h1.886c1.258 0 2.166-.2187 2.724-.6547.559-.4373 1.083-1.3879 1.572-2.8559l.158-.472c.138-.3853.2-.7773.182-1.1786-.017-.4014-.097-.7774-.236-1.1267l-10.006-24.2582h5.92l7.492 18.705h.157l7.282-18.705h5.764l-9.745 23.9435c-.104.3147-.428 1.144-.969 2.4893-.543 1.344-.969 2.3493-1.284 3.0133-.56 1.2226-1.092 2.2-1.599 2.9333-.506.7333-1.074 1.3266-1.702 1.7813z" />
              </g>
              <path
                d="m47.8976 27.6674c-.464-.4706-1.0746-.6999-1.6853-.6999-.6106 0-1.2213.2293-1.6853.6999l-10.1171 10.1238c-.464.464-1.0746.7-1.6853.7-.6106 0-1.2213-.2346-1.6853-.7l-5.0612-5.0545c-1.8626-1.8627-4.2986-2.7973-6.7399-2.7973s-4.8826.9346-6.7465 2.7973c0 0-11.742443 11.7477-11.805108 11.8104-.457324.464-.68665304 1.068-.68665304 1.672 0 .6106.23466204 1.2213.69998604 1.6853l3.369265 3.3692c.46399.464 1.07465.7 1.6853.7s1.22131-.236 1.6853-.7l10.11451-10.1131c.4639-.464 1.0746-.7 1.6853-.7.6106 0 1.2213.236 1.6853.7l5.0612 5.0612c1.8559 1.8627 4.2986 2.7906 6.7398 2.7906 2.4413 0 4.8826-.9279 6.7466-2.7906l11.7957-11.8144c.464-.464.6934-1.068.7-1.672.0067-.6173-.2293-1.2333-.7-1.6973l-3.3692-3.3692z"
                fill="#05f"
              />
              <path
                d="m61.3827.699986c-.464-.470657-1.0747-.699986-1.6853-.699986-.6107 0-1.2213.229329-1.6853.699986l-10.1171 10.123814c-.464.464-1.0747.7-1.6853.7-.6107 0-1.2214-.2347-1.6853-.7l-5.0613-5.05458c-1.8626-1.86263-4.2986-2.79728-6.7398-2.79728-2.4413 0-4.8826.93465-6.7466 2.79728 0 0-11.7424 11.74778-11.8051 11.81038-.4573.464-.6866 1.068-.6866 1.672 0 .6107.2346 1.2213.7 1.6853l3.3692 3.3693c.464.464 1.0747.7 1.6853.7.6107 0 1.2213-.236 1.6853-.7l10.1145-10.1132c.464-.4639 1.0746-.6999 1.6853-.6999s1.2213.236 1.6853.6999l5.0612 5.0613c1.856 1.8626 4.2986 2.7906 6.7399 2.7906s4.8826-.928 6.7465-2.7906l11.7958-11.81445c.464-.46399.6933-1.06798.7-1.67197.0066-.61732-.2294-1.23331-.7-1.6973l-3.3693-3.369261z"
                fill="#05f"
              />
            </g>
          </svg>
        </Link>

        <button
          ref={trigger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          className="block lg:hidden"
        >
          <ArrowLeftIcon className="fill-current" />
        </button>
      </div>
      {/* <!-- SIDEBAR HEADER --> */}

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        {/* <!-- Sidebar Menu --> */}
        <nav className="mt-5 flex flex-col gap-10 px-4 py-4 lg:mt-9 lg:px-6">
          {/* <!-- Menu Group --> */}
          {menuData().map((group, index) => {
            if (showMenuGroup(group, user!)) {
              return (
                <div key={index}>
                  <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">{group.groupName}</h3>
                  <ul className="mb-6 flex flex-col gap-1.5">
                    {/* <!-- Menu Item Dashboard --> */}

                    {group.nodes.map((menuItem, mIndex) => {
                      if (showMenu(menuItem, user!)) {
                        return <MenuItem key={mIndex} menuItem={menuItem} />;
                      }
                    })}
                  </ul>
                </div>
              );
            }
          })}
        </nav>
        {/* <!-- Sidebar Menu --> */}
      </div>
    </aside>
  );
};

const menuData = () => [
  {
    groupName: t`Menu`,
    nodes: [
      {
        icon: <IoPeople />,
        name: t`Users`,
        href: '#',
        roles: [RoleMatrixEnums['User.read'], RoleMatrixEnums['Merchant::User.read']],
        nodes: [
          {
            name: t`Regular`,
            icon: <IoStorefrontOutline />,
            href: '/backoffice/clients',
            roles: [RoleMatrixEnums['User.read']],
          },
          {
            name: t`Special`,
            href: '/backoffice/clients/special-users',
            roles: [RoleMatrixEnums['User.read']],
          },
          {
            name: t`B2B users`,
            href: '/backoffice/clients/b2b-users',
            roles: [RoleMatrixEnums['User.read']],
          },
          {
            name: t`Merchant users`,
            href: '/backoffice/clients/merchant-users',
            roles: [RoleMatrixEnums['Merchant::User.read']],
          },
        ],
      },
      {
        icon: <IoBusinessOutline />,
        name: t`Customer`,
        href: '#',
        roles: [
          RoleMatrixEnums['Merchant::Merchant.read'],
          RoleMatrixEnums['Merchant::Store.read'],
          RoleMatrixEnums['Category.read'],
          RoleMatrixEnums['Merchant::Tag.read'],
        ],
        nodes: [
          {
            name: t`Merchants`,
            href: '/backoffice/merchants',
            roles: [RoleMatrixEnums['Merchant::Merchant.read']],
          },
          {
            icon: <IoStorefrontOutline />,
            name: t`Stores`,
            href: '/backoffice/stores',
            roles: [RoleMatrixEnums['Merchant::Store.read']],
          },
          {
            icon: <FaList />,
            name: t`Categories`,
            href: '/backoffice/system/categories',
            roles: [RoleMatrixEnums['Category.read']],
          },
          {
            name: t`Tags`,
            href: '/backoffice/merchant-tag',
            roles: [RoleMatrixEnums['Merchant::Tag.read']],
          },
        ],
      },
      {
        icon: <FaMoneyBill />,
        name: t`Loan`,
        href: '#',
        roles: [
          RoleMatrixEnums['Loan::Loan.read'],
          RoleMatrixEnums['Loan::Loan::Long.read'],
          RoleMatrixEnums['Loan::Loan::Regular.read'],
          RoleMatrixEnums['Payment::Payment.read'],
        ],
        nodes: [
          {
            name: t`Regular loans`,
            href: '/backoffice/loans',
            roles: [RoleMatrixEnums['Loan::Loan::Regular.read']],
          },
          {
            name: t`Long loans`,
            href: '/backoffice/xac/xac-loans',
            roles: [RoleMatrixEnums['Loan::Loan::Long.read']],
          },
          {
            name: t`Long credit score`,
            href: '/backoffice/xac/credit-score',
            roles: [RoleMatrixEnums['Xac::CreditScore.read']],
          },
          {
            icon: <FaFileInvoiceDollar />,
            name: t`Invoice`,
            href: '/backoffice/invoices',
            roles: [RoleMatrixEnums['Loan::Invoice.read']],
          },
          {
            icon: <FaFileInvoiceDollar />,
            name: t`Payments`,
            href: '/backoffice/payments',
            roles: [RoleMatrixEnums['Payment::Payment.read']],
          },
        ],
      },
      {
        icon: <FaChartLine />,
        name: t`Loan reports`,
        href: '#',
        roles: [
          RoleMatrixEnums['Loan::Loan.read'],
          RoleMatrixEnums['Loan::Loan::Long.read'],
          RoleMatrixEnums['Loan::Loan::Regular.read'],
          RoleMatrixEnums['Payment::Payment.read'],
        ],
        nodes: [
          {
            name: t`Loan balance report`,
            href: '/backoffice/reports/loans',
            roles: [RoleMatrixEnums['Loan::Loan::Regular.read']],
          },
        ],
      },
      {
        icon: <FaMoneyBillTransfer />,
        name: t`Settlements`,
        href: '/backoffice/settlements',
        roles: [RoleMatrixEnums['Settlement::Settlement.read']],
      },
      {
        icon: <TbTransactionDollar />,
        name: t`Transaction history`,
        href: '/backoffice/transaction-history',
        roles: [RoleMatrixEnums['Settlement::Settlement.read']],
      },
      {
        icon: <FaHandshake />,
        name: t`Verification`,
        href: '#',
        roles: [
          RoleMatrixEnums['Verification.read'],
          RoleMatrixEnums['Verification::LoanModification.read'],
          RoleMatrixEnums['Verification::MerchantRequest.read'],
          RoleMatrixEnums['Verification::MerchantRequestBackoffice.read'],
          RoleMatrixEnums['Verification::SpecialUser.read'],
        ],
        nodes: [
          {
            name: t`Loan modification`,
            href: '/backoffice/system/verification/loan-modification',
            roles: [RoleMatrixEnums['Verification::LoanModification.read']],
          },
          {
            name: t`Merchant modification backoffice`,
            href: '/backoffice/system/verification/merchant-modification',
            roles: [RoleMatrixEnums['Verification::MerchantRequestBackoffice.read']],
          },
          {
            name: t`Merchant request`,
            href: '/backoffice/system/verification/merchant-request',
            roles: [RoleMatrixEnums['Verification::MerchantRequest.read']],
          },
          {
            name: t`Feedbacks`,
            href: '/backoffice/feedback',
            roles: [RoleMatrixEnums['Feedback.read']],
            nodes: [],
          },
        ],
      },
      {
        icon: <FaBitcoin />,
        name: 'SPC',
        href: '/backoffice/spc',
        roles: [RoleMatrixEnums['Wallet::Transaction.read']],
      },
      {
        icon: <FaPiggyBank />,
        name: t`Bank`,
        href: '#',
        roles: [
          RoleMatrixEnums['Bank::Account.read'],
          RoleMatrixEnums['Bank::Transaction.read'],
          RoleMatrixEnums['Bank::Transfer.read'],
          RoleMatrixEnums['Bank::CGW.read'],
        ],
        nodes: [
          {
            name: t`Bank transactions`,
            href: '/backoffice/bank/transaction',
            roles: [RoleMatrixEnums['Bank::Transaction.read']],
          },
          {
            name: t`Transfer`,
            href: '/backoffice/bank/transfer',
            roles: [RoleMatrixEnums['Bank::Transfer.read']],
          },
          {
            name: t`CGW`,
            href: '/backoffice/bank/cgw',
            roles: [RoleMatrixEnums['Bank::CGW.read']],
          },
        ],
      },
      {
        icon: <FaFileImage />,
        name: t`Content`,
        href: '#',
        roles: [RoleMatrixEnums['Banner.read']],
        nodes: [
          {
            icon: <FaFileImage />,
            name: t`Banner`,
            href: '/backoffice/banner',
            roles: [RoleMatrixEnums['Banner.read']],
            nodes: [],
          },
          {
            icon: <GrHelpBook />,
            name: t`Guides`,
            href: '/backoffice/guide',
            roles: [RoleMatrixEnums['Guide.read']],
            nodes: [],
          },
          {
            name: t`Article category`,
            href: '/backoffice/article/category',
            roles: [RoleMatrixEnums['Article::Category.read']],
          },
          {
            name: t`Articles`,
            href: '/backoffice/article/article',
            roles: [RoleMatrixEnums['Article::Article.read']],
          },
        ],
      },

      {
        icon: <FaRegCreditCard />,
        name: t`Credit funds`,
        href: '/backoffice/zms',
        roles: [RoleMatrixEnums['Zms.read']],
      },
      {
        icon: <FaDatabase />,
        name: t`Api logs`,
        href: '/backoffice/api-logs',
        roles: [RoleMatrixEnums['ApiLog.read']],
      },
    ],
  },
  {
    groupName: t`System settings`,
    nodes: [
      {
        icon: <FaUserSecret />,
        name: t`Credit scores products`,
        href: '/backoffice/system/credit-score-products',
        roles: [RoleMatrixEnums['CreditScore::CreditProduct.read']],
        nodes: [],
      },
      {
        icon: <FaList />,
        name: t`Loyalty level`,
        href: '/backoffice/loyalty-category',
        roles: [RoleMatrixEnums['User::LoyaltyCategory.read']],
        nodes: [],
      },
      {
        icon: <FaList />,
        name: t`Gamification`,
        href: '/backoffice/gamification',
        roles: [RoleMatrixEnums['Gamification::Gamification.read']],
        nodes: [],
      },
      {
        icon: <FaSliders />,
        name: t`Loan products`,
        href: '/backoffice/system/loan-products',
        roles: [RoleMatrixEnums['Loan::Product.read']],
        nodes: [],
      },
      {
        icon: <FaUserShield />,
        name: t`User permission`,
        href: '/backoffice/system/role',
        roles: [RoleMatrixEnums['UserRole.read']],
      },
      {
        icon: <FaPaypal />,
        name: t`Payment methods`,
        href: '/backoffice/payment-method',
        roles: [RoleMatrixEnums['Payment::Method.read']],
        nodes: [],
      },
    ],
  },
];

export default Sidebar;

type Group = ReturnType<typeof menuData>[0];

function showMenuGroup(group: Group, user: NonNullable<MeQuery['me']>): boolean {
  if (IsAdmin(user)) return true;
  let show = false;
  group.nodes.map((item) => {
    if (item.nodes && item.nodes?.length > 0) {
      item.nodes.map((child) => {
        if (HasPermissionByRoleName(user, child.roles)) show = true;
      });
    } else if (item?.roles && item?.roles?.length > 0) {
      if (HasPermissionByRoleName(user, item.roles)) show = true;
    }
  });
  return show;
}

function showMenu(item: Group['nodes'][0], user: NonNullable<MeQuery['me']>): boolean {
  if (IsAdmin(user)) return true;
  let show = false;
  if (item.nodes && item.nodes?.length > 0) {
    item.nodes.map((child) => {
      if (HasPermissionByRoleName(user, child.roles)) show = true;
    });
  } else if (item?.roles && item?.roles?.length > 0) {
    if (HasPermissionByRoleName(user, item.roles)) show = true;
  }
  return show;
}
