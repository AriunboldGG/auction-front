import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Modal, notification, Select } from 'antd';

import ImageField from '@/components/form/fields/imageField';
import { useLoyaltyCategoryCreateMutation } from '@/gql/mutation/loyaltyCategory/create.generated';
import { useLoyaltyCategoryUpdateMutation } from '@/gql/mutation/loyaltyCategory/update.generated';
import { useGetLoanProductsQuery } from '@/gql/query/loanProducts/loanProducts.generated';
import { formatGidToInt } from '@/utils/helper';
import { required } from '@/utils/rules';

type CategoryFormProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  category: any;
  close: () => void;
};

export default function CategoryForm({ category, close }: CategoryFormProps) {
  const [create, { loading: creating }] = useLoyaltyCategoryCreateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useLoyaltyCategoryUpdateMutation({ context: { upload: true } });
  const { data } = useGetLoanProductsQuery();
  const [form] = Form.useForm();
  return (
    <Modal
      title={t`Loyalty detail and abilities`}
      open
      onOk={() => form.submit()}
      onCancel={close}
      okButtonProps={{ loading: creating || updating }}
      width={600}
    >
      <Form
        layout="vertical"
        form={form}
        autoComplete="off"
        initialValues={category}
        onFinish={(variables) =>
          (category?.id ? update({ variables: { input: variables } }) : create({ variables: { input: variables } })).then(() => {
            notification.success({ message: t`Loyalty category saved` });
            close();
          })
        }
      >
        {category?.id && (
          <Form.Item name="id" className="hidden">
            <input type="hidden" value={category?.id} />
          </Form.Item>
        )}
        <Form.Item name="name" rules={[required]} label={t`Name`}>
          <Input placeholder={t`Woman, Electronic, Smart phone etc`} />
        </Form.Item>
        <Form.Item name="description" label={t`Description`}>
          <Input.TextArea placeholder={t`Description`} />
        </Form.Item>
        <ImageField imageSrc={category?.image?.url} width={343} height={220} fieldName="image" />
        <Form.Item name="active" rules={[required]} label={t`Status`}>
          <Select placeholder="Select status">
            <Select.Option value={true}>{t`Active`}</Select.Option>
            <Select.Option value={false}>{t`Inactive`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="isB2b" rules={[required]} label={t`Is B2B`}>
          <Select placeholder="Select">
            <Select.Option value={true}>{t`Yes`}</Select.Option>
            <Select.Option value={false}>{t`No`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name={['preferences', 'active_purchase_limit']} rules={[required]} label={t`Active purchase limit`}>
          <Input placeholder={t`1 or unlimited`} />
        </Form.Item>
        <Form.Item name={['preferences', 'credit_score_limit']} rules={[required]} label={t`Credit score limit`}>
          <InputNumber
            placeholder="3,000,000.00"
            className="w-full"
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/(,*)/g, '') || ''}
          />
        </Form.Item>
        <Form.Item name={['preferences', 'credit_spc_limit']} rules={[required]} label={t`Credit SPC limit`}>
          <InputNumber
            placeholder="3,000,000.00"
            className="w-full"
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value?.replace(/(,*)/g, '') || ''}
          />
        </Form.Item>
        <Form.Item name={['preferences', 'available_loan_products']} rules={[required]} label={t`Available loan products`}>
          <Select mode="multiple">
            {data?.loanProducts.nodes.map((item) => (
              <Select.Option key={item.id} value={formatGidToInt(item.id)}>
                {item.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
}
