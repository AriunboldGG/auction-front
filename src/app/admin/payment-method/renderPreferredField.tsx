'use client';

import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input } from 'antd';

import { PaymentMethodsQuery } from '@/gql/query/payment/method/methods.generated';
import { required } from '@/utils/rules';

export default function RenderPreferredField({ method }: { method: PaymentMethodsQuery['paymentMethods']['nodes'][0] }) {
  switch (method.type) {
    case 'Payment::Method::Xendit':
      return <XenditFields />;
    case 'Payment::Method::QPay':
      return <QPayFields />;
    default:
      return <div>{t`No implementation`}</div>;
  }
}

function XenditFields() {
  return (
    <>
      <Form.Item name={['preferences', 'server']} label={t`Server`} rules={[required]}>
        <Input placeholder={t`Server`} />
      </Form.Item>
      <Form.Item name={['preferences', 'api_key']} label={t`API Key`} rules={[required]}>
        <Input placeholder={t`API Key`} />
      </Form.Item>
      <Form.Item name={['preferences', 'web_hook']} label={t`Webhook`} rules={[required]}>
        <Input placeholder={t`Webhook`} />
      </Form.Item>
      <Form.Item name={['preferences', 'success_redirect_url']} label={t`Success redirect url`} rules={[required]}>
        <Input placeholder={t`Success redirect url`} />
      </Form.Item>
      <Form.Item name={['preferences', 'failure_redirect_url']} label={t`Failure redirect url`} rules={[required]}>
        <Input placeholder={t`Failure redirect url`} />
      </Form.Item>
    </>
  );
}

function QPayFields() {
  return (
    <>
      <Form.Item name={['preferences', 'server']} label={t`Server`} rules={[required]}>
        <Input placeholder={t`Server`} />
      </Form.Item>
      <Form.Item name={['preferences', 'username']} label={t`Username`} rules={[required]}>
        <Input placeholder={t`Username`} />
      </Form.Item>
      <Form.Item name={['preferences', 'password']} label={t`Password`} rules={[required]}>
        <Input placeholder={t`Password`} />
      </Form.Item>
      <Form.Item name={['preferences', 'invoice_code']} label={t`Invoice code`} rules={[required]}>
        <Input placeholder={t`Invoice code`} />
      </Form.Item>
      <Form.Item name={['preferences', 'web_hook']} label={t`Web hook`} rules={[required]}>
        <Input placeholder={t`Web hook`} />
      </Form.Item>
      <Form.Item name={['preferences', 'callback_url']} label={t`Call back url`} rules={[required]}>
        <Input placeholder={t`Call back url`} />
      </Form.Item>
      <Form.Item name={['preferences', 'success_url']} label={t`Success url`} rules={[required]}>
        <Input placeholder={t`Success url`} />
      </Form.Item>
    </>
  );
}
