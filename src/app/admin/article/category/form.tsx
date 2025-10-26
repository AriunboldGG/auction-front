import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, message, Modal, Select } from 'antd';

import { ArticleCategoryFragment } from '@/gql/fragment/article/category.generated';
import { useArticleCategoryCreateMutation } from '@/gql/mutation/article/category/create.generated';
import { useArticleCategoryUpdateMutation } from '@/gql/mutation/article/category/update.generated';
import { useGetRegionsQuery } from '@/gql/query/region/regions.generated';
import { required } from '@/utils/rules';

type Props = {
  category: ArticleCategoryFragment;
  close: () => void;
};

export default function ArticleCategoryForm({ category, close }: Props) {
  const [create, { loading: creating }] = useArticleCategoryCreateMutation();
  const [update, { loading: updating }] = useArticleCategoryUpdateMutation();
  const [form] = Form.useForm();
  const { data, loading } = useGetRegionsQuery({ fetchPolicy: 'network-only' });
  return (
    <Modal
      title={t`Category form`}
      open
      onOk={() => form.submit()}
      onCancel={close}
      okButtonProps={{ loading: creating || updating }}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={category}
        onFinish={(variables) =>
          (category?.id ? update({ variables: { input: variables } }) : create({ variables: { input: variables } })).then(() => {
            message.success('Category successfully saved');
            close();
          })
        }
      >
        <Form.Item name="id" hidden></Form.Item>
        <Form.Item name="name" rules={[required]} label={t`Name`}>
          <Input placeholder={t`Name`} />
        </Form.Item>
        <Form.Item name="isGlobal" label={t`Is Global`}>
          <Select>
            <Select.Option value={true}>{t`Yes`}</Select.Option>
            <Select.Option value={false}>{t`No`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="isActive" label={t`Is active`}>
          <Select>
            <Select.Option value={true}>{t`Yes`}</Select.Option>
            <Select.Option value={false}>{t`No`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="regionId" label={t`Region`}>
          <Select loading={loading}>
            <Select.Option value={undefined}>{t`Select`}</Select.Option>
            {data?.regions.nodes.map((region) => (
              <Select.Option key={region.id} value={region.id}>
                {region.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="position" rules={[required]} label={t`Position`}>
          <InputNumber placeholder={t`Position`} min={1} className="w-full" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
