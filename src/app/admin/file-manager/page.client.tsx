'use client';

import React from 'react';
import { t } from '@lingui/core/macro';
import { Button } from 'antd';

import SpFiles from '@/components/data/spFIles';
import PageHeader from '@/components/template/common/PageHeader';

export default function LoanProducts() {
  return (
    <>
      <PageHeader
        title={t`File manager`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="primary" onClick={() => false}>
              {t`Add file`}
            </Button>
          </div>
        }
      />
      <SpFiles choose={() => false} />
    </>
  );
}
