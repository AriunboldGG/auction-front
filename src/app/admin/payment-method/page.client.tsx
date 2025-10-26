'use client';

import React, { useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { t } from '@lingui/core/macro';
import { Button, Card, Form, Image, Input, InputNumber, List, notification, Select } from 'antd';

import ImageField from '@/components/form/fields/imageField';
import PageHeader from '@/components/template/common/PageHeader';
import { MethodStatus } from '@/gql/graphql';
import { usePaymentMethodUpdateMutation } from '@/gql/mutation/payment/method/paymentMethodUpdate.generated';
import { PaymentMethodsQuery, usePaymentMethodsQuery } from '@/gql/query/payment/method/methods.generated';
import { useDebounce } from '@/utils/helper';
import { required } from '@/utils/rules';

export default function PaymentMethods() {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data, loading: fetching } = usePaymentMethodsQuery({
    variables: { filter: { name: { cont: debouncedSearch } } },
    fetchPolicy: 'network-only',
  });
  const [form] = Form.useForm();
  const [method, setMethod] = React.useState<PaymentMethodsQuery['paymentMethods']['nodes'][0] | null>(null);
  const [update, { loading: updating }] = usePaymentMethodUpdateMutation({ context: { upload: true } });

  useEffect(() => {
    form.resetFields();
  }, [method, form]);

  return (
    <>
      <PageHeader title={t`Payment methods`} />
      <div className="flex flex-row gap-5">
        <Card title={t`Methods`} className="w-full lg:w-1/3">
          <Input onChange={(event) => setSearch(event.target.value)} type="text" placeholder="Search" suffix={<FaSearch />} />
          <List
            loading={fetching}
            itemLayout="horizontal"
            dataSource={(data?.paymentMethods.nodes as PaymentMethodsQuery['paymentMethods']['nodes']) || []}
            renderItem={(item, index) => (
              <List.Item
                key={index}
                onClick={() => {
                  setMethod(null);
                  setMethod(item);
                }}
              >
                <List.Item.Meta
                  className="cursor-pointer"
                  avatar={<Image alt={item.name} src={item.image?.url} width={50} />}
                  title={<span className={`${method?.id === item.id ? 'font-bold' : 'font-normal'}`}>{item.name}</span>}
                  description={item.description}
                />
              </List.Item>
            )}
          />
        </Card>
        <Card title={t`Method detail`} className="w-full lg:w-2/3">
          {!!method ? (
            <div>
              <Form
                form={form}
                layout="vertical"
                initialValues={method}
                onFinish={(variables) => {
                  update({ variables: { input: variables } }).then(() => {
                    notification.success({ message: t`Method updated` });
                  });
                }}
              >
                <Form.Item hidden name="id">
                  <input type="hidden" value={method.id} />
                </Form.Item>
                <Form.Item name="name" rules={[required]} label={t`Name`}>
                  <Input placeholder={t`Name`} />
                </Form.Item>
                <Form.Item name="description" label={t`Description`}>
                  <Input.TextArea placeholder={t`Description`} />
                </Form.Item>
                <Form.Item name="currency" label={t`Currency`} rules={[required]}>
                  <Input placeholder={t`Currency`} disabled />
                </Form.Item>
                <Form.Item name="status" rules={[required]} label={t`Status`}>
                  <Select>
                    {Object.keys(MethodStatus).map((key) => (
                      <Select.Option key={key} value={key.toLowerCase()}>
                        {key}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item name={['preferences', 'fee_type']} label={t`Fee type`} rules={[required]}>
                  <Select placeholder={t`Fee type`}>
                    <Select.Option value="fixed">{t`Fixed`}</Select.Option>
                    <Select.Option value="percentage">{t`Percentage`}</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name={['preferences', 'fee_amount']} label={t`Fee amount`} rules={[required]}>
                  <InputNumber min={0} placeholder={t`Fee amount`} className="w-full" />
                </Form.Item>
                <ImageField fieldName="image" labelName={t`Image`} width={200} height={200} imageSrc={method.image?.url} />
                {/*<RenderPreferredField method={method} />*/}
                <Button loading={updating} type="primary" className="w-full" onClick={() => form.submit()}>{t`Save`}</Button>
              </Form>
            </div>
          ) : (
            <div className="flex items-center justify-center text-bodydark">{t`Select payment method`}</div>
          )}
        </Card>
      </div>
    </>
  );
}
