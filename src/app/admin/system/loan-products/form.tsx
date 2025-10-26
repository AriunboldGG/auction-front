import React from 'react';
import { t } from '@lingui/core/macro';
import { Col, Form, Input, InputNumber, message, Modal, Row, Select } from 'antd';

import ImageField from '@/components/form/fields/imageField';
import { DurationUnit, ProductStatus } from '@/gql/graphql';
import { useLoanProductCreateMutation } from '@/gql/mutation/loanProduct/loanProductCreate.generated';
import { useLoanProductUpdateMutation } from '@/gql/mutation/loanProduct/loanProductUpdate.generated';
import { GetLoanProductsQuery } from '@/gql/query/loanProducts/loanProducts.generated';
import { required } from '@/utils/rules';

type productFormProps = {
  product: GetLoanProductsQuery['loanProducts']['nodes'][0];
  close: () => void;
};

export default function LoanProductForm({ product, close }: productFormProps) {
  const [create, { loading: creating }] = useLoanProductCreateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useLoanProductUpdateMutation({ context: { upload: true } });
  const [form] = Form.useForm();
  const [hasAdvance, setHasAdvance] = React.useState(false);
  return (
    <Modal
      title={t`Loan product form`}
      open
      onOk={() => form.submit()}
      onCancel={close}
      width={1200}
      okButtonProps={{ loading: creating || updating }}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={product}
        onFinish={(variables) =>
          (product?.id ? update({ variables: { input: variables } }) : create({ variables: { input: variables } })).then(() => {
            message.success('Loan product successfully saved');
            close();
          })
        }
      >
        {product?.id && (
          <Form.Item name="id" className="hidden">
            <input type="hidden" value={product?.id} />
          </Form.Item>
        )}
        <Row gutter={20}>
          <Col span={12}>
            <Form.Item name="name" rules={[required]} label={t`Name`}>
              <Input placeholder={t`Name`} />
            </Form.Item>
            <Form.Item name="status" label={t`Status`}>
              <Select placeholder="Select status">
                {Object.keys(ProductStatus).map((key) => (
                  <Select.Option key={key} value={key.toLowerCase()}>
                    {key.toLowerCase()}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item name="description" label={t`Description`}>
              <Input.TextArea placeholder={t`Description`} />
            </Form.Item>
            <Form.Item name="durationUnit" rules={[required]} label={t`Duration unit`}>
              <Select placeholder={t`Duration unit`}>
                {Object.keys(DurationUnit).map((key) => (
                  <Select.Option key={key} value={key.toLowerCase()}>
                    {key}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item name="duration" rules={[required]} label={t`Duration`}>
              <InputNumber type="number" min={1} placeholder={t`Accept only number`} className="w-full" />
            </Form.Item>
            <Form.Item name="divisionPeriod" rules={[required]} label={t`Division period`}>
              <InputNumber type="number" min={1} placeholder={t`Accept only number`} className="w-full" />
            </Form.Item>
            <Form.Item name="maxLoanAmount" rules={[required]} label={t`Max loan amount`}>
              <InputNumber
                style={{ width: '100%' }}
                placeholder={t`Accept only number`}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value?.replace(/(,*)/g, '') || ''}
              />
            </Form.Item>
            <Form.Item name="minLoanAmount" rules={[required]} label={t`Min loan amount`}>
              <InputNumber
                style={{ width: '100%' }}
                placeholder={t`Accept only number`}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value?.replace(/(,*)/g, '') || ''}
              />
            </Form.Item>
            <Form.Item name="position" label={t`Sort`}>
              <InputNumber type="number" min={1} placeholder={t`Accept only number`} className="w-full" />
            </Form.Item>
            <ImageField imageSrc={product?.image?.url} width={60} height={60} fieldName="image" />
            <ImageField imageSrc={product?.icon?.url} width={60} height={60} fieldName="icon" />
          </Col>
          <Col span={12}>
            <Form.Item name="hasAdvance" label={t`Has advance`}>
              <Select onChange={(val) => setHasAdvance(val)} value={hasAdvance}>
                <Select.Option value={true}>{t`Yes`}</Select.Option>
                <Select.Option value={false}>{t`No`}</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="advancePercent" label={t`Advance percent`}>
              <InputNumber style={{ width: '100%' }} placeholder={t`Accept only number`} min={0} max={100} suffix="%" />
            </Form.Item>
            <Form.Item name="isAdvanceSpc" label={t`Pay advance SPC`}>
              <Select>
                <Select.Option value={true}>{t`Yes`}</Select.Option>
                <Select.Option value={false}>{t`No`}</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="advanceSpcPercent" label={t`Advance SPC percent`}>
              <InputNumber style={{ width: '100%' }} placeholder={t`Accept only number`} min={0} max={100} suffix="%" />
            </Form.Item>
            <Form.Item name="isLockSpc" label={t`Lock SPC`}>
              <Select>
                <Select.Option value={true}>{t`Yes`}</Select.Option>
                <Select.Option value={false}>{t`No`}</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="dedicatedClass" rules={[required]} label={t`Dedicated class`}>
              <Select placeholder="Select class">
                <Select.Option value="Loan::Loan::Regular">Regular</Select.Option>
                <Select.Option value="Loan::Loan::Long">Urtaar</Select.Option>
                <Select.Option value="Loan::Loan::Car">Car</Select.Option>
                <Select.Option value="Loan::Loan::Property">Property</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}
