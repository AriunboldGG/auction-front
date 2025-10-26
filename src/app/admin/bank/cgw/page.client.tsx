'use client';

import React, { useState } from 'react';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, InputNumber, List, notification, Select, Spin, Switch, Tag } from 'antd';

import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useCgwCreateMutation } from '@/gql/mutation/bank/cgw/create.generated';
import { useCgwUpdateMutation } from '@/gql/mutation/bank/cgw/update.generated';
import { useCgwsQuery } from '@/gql/query/bank/cgw/cgws.generated';
// import { formatMoney } from '@/utils/helper';
import { required } from '@/utils/rules';

export default function Cgws() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [cgw, setCgw] = useState<any>(null);
  const { data, loading, refetch } = useCgwsQuery({ fetchPolicy: 'network-only' });
  const [update, { loading: updating }] = useCgwUpdateMutation();

  const notice = () => {
    notification.success({ message: t`Submitted successfully` });
    refetch();
  };

  return (
    <>
      <PageHeader title={t`List of banks`} />
      <div className="flex flex-row gap-4">
        <div className="w-[400px]">
          <Panel title={t`Corporate gateways`} hasHeader>
            <List
              itemLayout="horizontal"
              dataSource={data?.cgws?.nodes}
              loading={loading}
              className="-mx-4 -my-5 h-[calc(100vh-220px)] overflow-y-auto"
              renderItem={(item, index) => (
                <List.Item
                  key={index}
                  className="cursor-pointer hover:bg-gray"
                  onClick={() => {
                    setCgw(null);
                    setTimeout(() => setCgw(item), 100);
                  }}
                >
                  <List.Item.Meta title={<span className="font-semibold">{item.name}</span>} className="px-4" />
                  {item.status === 'active' ? <Tag color="green">{t`Active`}</Tag> : <Tag color="default">{t`Inactive`}</Tag>}
                </List.Item>
              )}
            />
          </Panel>
        </div>
        <div className="flex-1">
          <Panel
            title={t`Edit`}
            hasHeader
            headerRight={
              updating ? (
                <Spin />
              ) : (
                <Switch
                  checked={cgw?.status === 'active'}
                  onChange={(active) =>
                    update({ variables: { input: { id: cgw?.id as string, status: active ? 'active' : 'inactive' } } }).then(() =>
                      notice(),
                    )
                  }
                />
              )
            }
          >
            {cgw ? (
              <RenderCGWForm cgw={cgw} refetch={refetch} cancel={() => setCgw(null)} />
            ) : (
              <p className="text-center text-body">{t`Select cgw`}</p>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cgw: any;
  refetch: () => void;
  cancel: () => void;
};

function RenderCGWForm({ cgw, refetch, cancel }: Props) {
  const [form] = Form.useForm();
  const [create, { loading: creating }] = useCgwCreateMutation();
  const [update, { loading: updating }] = useCgwUpdateMutation();
  const notice = () => {
    notification.success({ message: t`Submitted successfully` });
    refetch();
  };
  return (
    <Form
      form={form}
      onFinish={(variables) => {
        if (cgw?.id) {
          update({ variables: { input: { id: cgw?.id, ...variables } } }).then(() => {
            notice();
          });
        } else {
          create({ variables }).then(() => {
            notice();
          });
        }
      }}
      initialValues={cgw}
      layout="vertical"
    >
      <Form.Item label={t`Name`} name="name" rules={[required]}>
        <Input placeholder={t`Name`} />
      </Form.Item>
      <Form.Item label={t`Is credit`} name="isCredit" rules={[required]}>
        <Select>
          <Select.Option value={true}>{t`Yes`}</Select.Option>
          <Select.Option value={false}>{t`No`}</Select.Option>
        </Select>
      </Form.Item>
      <Tag className="mb-3 w-full py-3 text-center" color="green">
        {t`Current balance`}: '**************'
        {/*{formatMoney(cgw?.balance)}*/}
      </Tag>
      <Form.Item label={t`Min balance`} name="minBalance" rules={[required]}>
        <InputNumber
          style={{ width: '100%' }}
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={(value) => value?.replace(/(,*)/g, '') || ''}
        />
      </Form.Item>
      <Form.Item label={t`Transfer username`} name="transferUsername">
        <Input placeholder={t`Transfer username`} />
      </Form.Item>
      <Form.Item label={t`Transfer password`} name="transferPassword">
        <Input placeholder={t`Transfer password`} />
      </Form.Item>
      <Form.List
        name={['preferences', 'phones']}
        rules={[
          {
            validator: async (_, phones) => {
              if (!phones || phones.length < 2) {
                return Promise.reject(new Error('At least 2 phone numbers'));
              }
            },
          },
        ]}
      >
        {(fields, { add, remove }, { errors }) => (
          <>
            {fields.map((field, index) => (
              <Form.Item label={index === 0 ? 'Phones' : ''} required={false} key={index}>
                <Form.Item
                  {...field}
                  validateTrigger={['onChange', 'onBlur']}
                  rules={[
                    {
                      pattern: /^976\d{8}$/, // Regex for phone numbers starting with 976 followed by 7 digits
                      message: t`Phone number must starts with 976 and be 11 digits long`,
                    },
                  ]}
                  noStyle
                >
                  <InputNumber placeholder={t`Phone number`} className="w-[300px]" />
                </Form.Item>
                {fields.length > 1 ? (
                  <MinusCircleOutlined className="dynamic-delete-button ml-2" onClick={() => remove(field.name)} />
                ) : null}
              </Form.Item>
            ))}
            <Form.Item>
              <Button type="dashed" onClick={() => add()} style={{ width: '60%' }} icon={<PlusOutlined />}>
                {t`Add phone`}
              </Button>
              <Form.ErrorList errors={errors} />
            </Form.Item>
          </>
        )}
      </Form.List>
      <div className="flex flex-row justify-end gap-3 text-right">
        <Button type="default" onClick={cancel}>{t`Cancel`}</Button>
        <Button loading={updating || creating} type="primary" onClick={form.submit}>{t`Save`}</Button>
      </div>
    </Form>
  );
}
