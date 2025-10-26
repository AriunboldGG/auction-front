import { t } from '@lingui/core/macro';
import { Metadata } from 'next';

import { ssrActivateLocale } from '@/translations/loader';

import PageClient from './page.client';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  await ssrActivateLocale(locale);

  return { title: t`Loan modification`, description: t`Loan modifications` };
}

export default function LoanModification() {
  return <PageClient />;
}
