import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Descriptions, Form, Input, InputNumber, Modal, notification, Select } from 'antd';

import { MerchantField } from '@/components/form/fields';
import { useCreateMerchantRequestBackofficeMutation } from '@/gql/mutation/verification/merchantRequestBackoffice/create.generated';
import { SearchMerchantsQuery } from '@/gql/query/merchant/searchMerchants.generated';
import { formatGidToInt } from '@/utils/helper';
import { required } from '@/utils/rules';

type Props = {
  close: () => void;
};
export default function MerchModVerificationForm({ close }: Props) {
  const [form] = Form.useForm();
  const [create, { loading }] = useCreateMerchantRequestBackofficeMutation({ context: { upload: true } });
  const [merchant, setMerchant] = useState<SearchMerchantsQuery['merchants']['nodes'][0]>();
  const [contract, setContract] = useState<File>();
  return (
    <Modal
      title={t`Create request`}
      open
      cancelText={t`Cancel`}
      onCancel={close}
      okText={t`Create`}
      okButtonProps={{ loading: loading }}
      onOk={() => form.submit()}
    >
      <div className="my-3">
        <h3 className="mb-2">{t`Select merchant`}</h3>
        <MerchantField
          placeholder={t`Select merchant`}
          onSelectItem={(merch) => {
            setMerchant({ changeAllStore: false, ...merch });
            form.setFieldValue('merchantId', merch.id);
          }}
        />
      </div>
      {!!merchant && (
        <>
          <Form
            initialValues={merchant}
            form={form}
            onFinish={(values) => {
              create({
                variables: {
                  input: {
                    merchantId: formatGidToInt(values.merchantId),
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    storeIds: values.storeIds.map((id: any) => formatGidToInt(id)) as number[],
                    feePercent: values.feePercent as number,
                    settlementDay: values.settlementDay as number,
                    changeAllStore: values.changeAllStore as boolean,
                    requestReason: values.requestReason as string,
                    contract: contract,
                  },
                },
              }).then(() => {
                close();
                notification.success({ message: t`Request created` });
              });
            }}
            layout="vertical"
          >
            <Form.Item name="merchantId" label="Select merchant" rules={[required]} hidden>
              <input type="hidden" value={merchant.id} />
            </Form.Item>
            {!!merchant && (
              <Form.Item name="storeIds" label="Select store">
                <Select
                  mode="tags"
                  placeholder={t`Select stores`}
                  onChange={() => {
                    if (form.getFieldValue('storeIds').length === merchant?.stores.nodes.length) {
                      form.setFieldValue('changeAllStore', true);
                    }
                  }}
                >
                  {merchant.stores.nodes.map((store) => (
                    <Select.Option key={store.id}>{store.name}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            )}
            <Form.Item name="changeAllStore" label="Change all stores" rules={[required]}>
              <Select
                value={false}
                onChange={(value) => {
                  if (value) {
                    form.setFieldValue(
                      'storeIds',
                      merchant?.stores.nodes.map((store) => store.id),
                    );
                  } else {
                    form.setFieldValue('storeIds', []);
                  }
                }}
              >
                <Select.Option value={true}>Yes</Select.Option>
                <Select.Option value={false}>No</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="feePercent" label={t`Fee percent`} rules={[required]}>
              <InputNumber min={0} max={15} placeholder={t`FeePercent`} className="w-full" suffix="%" />
            </Form.Item>
            <Form.Item name="settlementDay" label={t`Settlement delay`} rules={[required]}>
              <InputNumber min={0} max={30} placeholder={t`Settlement delay`} className="w-full" />
            </Form.Item>
            <Form.Item name="requestReason" label={t`Request reason`} rules={[required]}>
              <Input.TextArea placeholder={t`Request reason`} rows={5} />
            </Form.Item>
            <div className="my-3">
              <input type="file" accept="application/pdf" onChange={(e) => setContract(e.target?.files?.[0])} />
            </div>
          </Form>
          <Descriptions
            title={t`Merchant's info`}
            bordered
            size="small"
            items={[
              {
                key: '1',
                label: t`Merchant name`,
                children: merchant?.name,
                span: 24,
              },
              {
                key: '4',
                label: t`Contract number`,
                children: merchant?.contractNumber,
                span: 24,
              },
              {
                key: '2',
                label: t`Fee percent`,
                children: merchant?.feePercent,
                span: 24,
              },
              {
                key: '3',
                label: t`Settlement delay`,
                children: merchant?.settlementDay,
                span: 24,
              },
            ]}
          />
        </>
      )}
    </Modal>
  );
}
