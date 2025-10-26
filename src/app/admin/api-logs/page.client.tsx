'use client';

import React from 'react';
import { t } from '@lingui/core/macro';

import ApiLogList from '@/app/[locale]/backoffice/api-logs/list';
import PageHeader from '@/components/template/common/PageHeader';

export default function ApiLogsClient() {
  return (
    <>
      <PageHeader title={t`Api logs`} />
      <ApiLogList />
    </>
  );
}
