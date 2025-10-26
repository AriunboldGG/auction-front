'use client';

import React, { useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, List, notification } from 'antd';
import dynamic from 'next/dynamic';

import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useCreateFaqMutation } from '@/gql/mutation/faq/faqCreate.generated';
import { useUpdateFaqMutation } from '@/gql/mutation/faq/faqUpdate.generated';
import { useGetFaqsQuery } from '@/gql/query/faq/faqs.generated';
import { required } from '@/utils/rules';

const SpCkeditor = dynamic(() => import('@/components/form/SpCkeditor'), { ssr: false });

export default function Documentations() {
  const { data: faqData, loading, error, refetch } = useGetFaqsQuery({ nextFetchPolicy: 'network-only' });
  const [create, { loading: creating }] = useCreateFaqMutation();
  const [update, { loading: updating }] = useUpdateFaqMutation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [faq, setFaq] = useState<any>(null);
  const [form] = Form.useForm();
  useEffect(() => {
    if (faq) {
      form.setFieldsValue(faq);
    } else {
      form.resetFields();
    }
  }, [faq, form]);
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error...</div>;

  return (
    <>
      <PageHeader
        title={t`Faqs`}
        rightSection={
          <div className="flex flex-row gap-2">
            {!faq && <Button onClick={() => setFaq({})} type="primary">{t`Add faq`}</Button>}
            {!!faq && (
              <div className="flex flex-row gap-2">
                <Button
                  type="default"
                  onClick={() => {
                    setFaq(null);
                  }}
                >{t`Cancel`}</Button>
                <Button type="primary" loading={creating || updating} onClick={form.submit}>{t`Save`}</Button>
              </div>
            )}
          </div>
        }
      />
      <div className="flex flex-row gap-4">
        <div className="w-[400px]">
          <Panel title={t`Faqs`} hasHeader>
            <List
              itemLayout="horizontal"
              dataSource={faqData?.faqs?.nodes}
              className="-mx-4 -my-5 h-[calc(100vh-220px)] overflow-y-auto"
              renderItem={(item, index) => (
                <List.Item
                  key={index}
                  className="cursor-pointer hover:bg-gray"
                  onClick={() => {
                    setFaq(item);
                  }}
                >
                  <List.Item.Meta title={<span className="font-semibold">{item.question}</span>} className="px-4" />
                </List.Item>
              )}
            />
          </Panel>
        </div>
        <div className="flex-1">
          <Panel title={t`Edit`} hasHeader>
            <div className="flex-1">
              {faq ? (
                <Form
                  initialValues={faq}
                  layout="vertical"
                  form={form}
                  onFinish={(variables) => {
                    if (faq?.id) {
                      update({ variables: { id: faq?.id, ...variables } }).then(() => {
                        notification.success({ message: t`Faq successfully updated` });
                        refetch();
                        setFaq(null);
                      });
                    } else {
                      create({ variables }).then(() => {
                        notification.success({ message: t`Faq successfully created` });
                        refetch();
                        setFaq(null);
                      });
                    }
                  }}
                >
                  <Form.Item name="question" label={t`Question`} rules={[required]}>
                    <Input />
                  </Form.Item>
                  <Form.Item name="answer" label={t`Answer`} rules={[required]} className="hidden">
                    <Input type="hidden" />
                  </Form.Item>
                  <div className="mt-4">
                    <SpCkeditor initialData={faq?.answer} onChange={(val) => form.setFieldValue('answer', val)} />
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
