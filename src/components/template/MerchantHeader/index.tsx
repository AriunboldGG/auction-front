'use client';
import React, { ReactElement, useContext, useEffect, useState } from 'react';
import { IconContext } from 'react-icons';
import { RiMenuFoldLine, RiMenuUnfoldLine, RiSearchLine } from 'react-icons/ri';
import { LoadingOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { AutoComplete } from 'antd';
import Cookie from 'js-cookie';
import Image from 'next/image';
import { useTheme } from 'next-themes';

import { RenderStatusAsTagForGrid } from '@/app/[locale]/merchant-web/sales/components/enum_helper';
import Link from '@/components/link';
import { useRouter } from '@/components/navigation';
import { LoanStatus } from '@/gql/graphql';
import { useSearchLoansByPurchaseNumberOrUserPhoneLazyQuery } from '@/gql/query/loan/searchByPurchaseNumber.generated';
import { formatMoney } from '@/utils/helper';
import { useDebounce } from '@/utils/hooks';
import { UserContext } from '@/utils/providers';
import { MerchantContext } from '@/utils/providers/MerchantProvider';

import ChangeLanguage from '../ChangeLanguage';
// import DropdownNotification from './DropdownNotification';
import DropdownUser from './DropdownUser';

type SearchResultBase = {
  id: string;
  status: LoanStatus;
  amount: number;
  number: string;
};

type SearchResult = SearchResultBase;

type SearchResultRendered = SearchResultBase & {
  label: ReactElement;
  value: string;
};

// const searchLimit = 3;
const searchInputMinimumLength = 4;
const debounceTimeMs = 700;

const Header = (props: { sidebarOpen: string | boolean | undefined; setSidebarOpen: (arg0: boolean) => void }) => {
  const { resolvedTheme } = useTheme();
  const router = useRouter();
  const { user } = useContext(UserContext);
  if (!Cookie.get('SP-REGION-ID') && user?.region.id) {
    Cookie.set('SP-REGION-ID', user?.region.id);
  }

  const { merchant } = useContext(MerchantContext);
  const [searchByPurchaseIdInCurrentMerchant, { loading: searching }] = useSearchLoansByPurchaseNumberOrUserPhoneLazyQuery();
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearchInput = useDebounce(searchInput, debounceTimeMs);

  useEffect(() => {
    if (debouncedSearchInput) onSearchInputChange(debouncedSearchInput);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchInput]);

  const onSearchInputChange = async (debouncedInput: string) => {
    if (debouncedInput === '' || debouncedInput.length < searchInputMinimumLength) return;
    if (!merchant) return;

    const searchResponse = await searchByPurchaseIdInCurrentMerchant({
      variables: {
        loanNumberOrUserPhone: debouncedInput,
        merchantId: merchant.id,
      },
    });

    setSearchResults(searchResponse.data?.searchLoans.nodes || []);
  };

  const onSearchResultSelected = (value: string, options: SearchResultRendered) => {
    router.push(`/merchant-web/sales/details/${options.id}`);
  };

  const searchResultRendered = (loan: SearchResult): SearchResultRendered => ({
    id: loan.id,
    number: loan.number,
    status: loan.status,
    amount: loan.amount,
    value: loan.number,
    label: (
      <div className="flex justify-between" key={loan.id}>
        <span className="font-bold text-black">{loan.number}</span>
        {RenderStatusAsTagForGrid(loan.status)}
        <span>Amount: {formatMoney(loan.amount)}</span>
      </div>
    ),
  });

  return (
    <IconContext.Provider value={{}}>
      <header className="sticky top-0 z-999 flex w-full bg-white drop-shadow-1 dark:bg-boxdark dark:drop-shadow-none">
        <div className="flex flex-grow items-center justify-between py-4 pr-4 shadow-2 md:pr-6 2xl:pr-11">
          <div className="flex items-center">
            <Link className="ml-6 block flex-shrink-0 lg:hidden" href="/">
              <Image
                width={120}
                height={20}
                unoptimized
                src={resolvedTheme === 'dark' ? '/logo.svg' : '/logo-dark.png'}
                alt="Logo"
              />
            </Link>

            <button
              aria-controls="sidebar"
              onClick={(e) => {
                e.stopPropagation();
                props.setSidebarOpen(!props.sidebarOpen);
              }}
            >
              {props.sidebarOpen ? (
                <RiMenuFoldLine className="mx-6 h-5 w-5 text-black" />
              ) : (
                <RiMenuUnfoldLine className="mx-6 h-5 w-5 text-black" />
              )}
            </button>

            <div>
              {searching && <LoadingOutlined className="h-5 w-5" />}
              {!searching && <RiSearchLine className="hidden h-5 w-5" />}
            </div>
            <AutoComplete
              options={searchResults.map(searchResultRendered)}
              placeholder={t`Search by purchase number`}
              onSearch={setSearchInput}
              onSelect={onSearchResultSelected}
              allowClear
              variant="borderless"
              size="large"
              className="hidden w-125"
            />
          </div>

          <div className="flex items-center gap-3">
            <DropdownUser />
          </div>
        </div>
      </header>
    </IconContext.Provider>
  );
};

export default Header;
