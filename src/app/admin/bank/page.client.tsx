'use client';

import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, List } from 'antd';

import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';

const bankData = {
  banks: {
    nodes: [
      {
        id: 1,
        name: 'Bank 1',
      },
    ],
  },
};

export default function Documentations() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [doc, setDoc] = useState<any>(null);
  const [form] = Form.useForm();

  return (
    <>
      <PageHeader
        title={t`List of banks`}
        rightSection={
          <div className="flex flex-row gap-2">
            {!doc && <Button onClick={() => setDoc({})} type="primary">{t`Add documentation`}</Button>}
            {!!doc && (
              <div className="flex flex-row gap-2">
                <Button type="default" onClick={() => setDoc(undefined)}>{t`Cancel`}</Button>
                <Button type="primary" onClick={form.submit}>{t`Save`}</Button>
              </div>
            )}
          </div>
        }
      />
      <div className="flex flex-row gap-4">
        <div className="w-[400px]">
          <Panel title={t`Banks`} hasHeader>
            <List
              itemLayout="horizontal"
              dataSource={bankData?.banks?.nodes}
              className="-mx-4 -my-5 h-[calc(100vh-220px)] overflow-y-auto"
              renderItem={(item, index) => (
                <List.Item key={index} className="cursor-pointer hover:bg-gray" onClick={() => setDoc(item)}>
                  <List.Item.Meta title={<span className="font-semibold">{item.name}</span>} className="px-4" />
                </List.Item>
              )}
            />
          </Panel>
        </div>
        <div className="flex-1">
          <Panel title={t`Edit`} hasHeader>
            <div>Bank's config here</div>
          </Panel>
        </div>
      </div>
    </>
  );
}
