'use client';

import React, { useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, List, notification } from 'antd';
import dynamic from 'next/dynamic';

import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useCreateDocumentationMutation } from '@/gql/mutation/documentation/documentationCreate.generated';
import { useUpdateDocumentationMutation } from '@/gql/mutation/documentation/documentationUpdate.generated';
import { useGetDocumentationsQuery } from '@/gql/query/documentation/documentations.generated';
import { required } from '@/utils/rules';

const SpCkeditor = dynamic(() => import('@/components/form/SpCkeditor'), { ssr: false });

export default function Documentations() {
  const { data: docData, loading, error, refetch } = useGetDocumentationsQuery({ nextFetchPolicy: 'network-only' });
  const [create, { loading: creating }] = useCreateDocumentationMutation();
  const [update, { loading: updating }] = useUpdateDocumentationMutation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [doc, setDoc] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    if (doc) {
      form.setFieldsValue(doc);
    } else {
      form.resetFields();
    }
  }, [doc, form]);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error...</div>;

  return (
    <>
      <PageHeader
        title={t`Documentations`}
        rightSection={
          <div className="flex flex-row gap-2">
            {!doc && <Button onClick={() => setDoc({})} type="primary">{t`Add documentation`}</Button>}
            {!!doc && (
              <div className="flex flex-row gap-2">
                <Button type="default" onClick={() => setDoc(undefined)}>{t`Cancel`}</Button>
                <Button type="primary" loading={creating || updating} onClick={form.submit}>{t`Save`}</Button>
              </div>
            )}
          </div>
        }
      />
      <div className="flex flex-row gap-4">
        <div className="w-[400px]">
          <Panel title={t`Documentations`} hasHeader>
            <List
              itemLayout="horizontal"
              dataSource={docData?.documentations?.nodes}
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
            <div className="flex-1">
              {!!doc ? (
                <Form
                  initialValues={doc}
                  layout="vertical"
                  form={form}
                  onFinish={(variables) => {
                    if (doc?.id) {
                      update({ variables: { id: doc?.id, ...variables } }).then(() => {
                        notification.success({ message: t`Documentation successfully updated` });
                        refetch();
                        setDoc(null);
                      });
                    } else {
                      create({ variables }).then(() => {
                        notification.success({ message: t`Documentation successfully created` });
                        refetch();
                        setDoc(null);
                      });
                    }
                  }}
                >
                  <Form.Item name="name" label={t`Name`} rules={[required]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name="body" label={t`Body`} rules={[required]} className="hidden">
                    <Input type="hidden" />
                  </Form.Item>
                  <div className="mt-4">
                    <SpCkeditor initialData={doc?.body} onChange={(val) => form.setFieldValue('body', val)} />
                  </div>
                </Form>
              ) : (
                <div className="flex h-full flex-col items-center justify-center">
                  <div className="text-gray-400">{t`Select a documentation`}</div>
                </div>
              )}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
