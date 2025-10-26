import React, { useEffect } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Card, Form, Input, message, Select } from 'antd';

import ImageField from '@/components/form/fields/imageField';
import { useCategoryUpdateMutation } from '@/gql/mutation/category/categoryUpdate.generated';
import { useGetCategoryQuery } from '@/gql/query/category/getCategory.generated';
import { required } from '@/utils/rules';

type CategoryFormProps = {
  id: string;
  refresh?: () => void;
};

export default function CategoryUpdateForm({ id }: CategoryFormProps) {
  const [update, { loading: updating }] = useCategoryUpdateMutation({ context: { upload: true } });
  const { data, loading: fetching } = useGetCategoryQuery({ variables: { id: id } });
  const [form] = Form.useForm();

  const category = data?.category?.__typename === 'Category' ? data.category : undefined;

  useEffect(() => {
    form.setFieldsValue(category);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return (
    <Card
      title={t`Update category`}
      loading={fetching}
      extra={<Button type="primary" onClick={() => form.submit()} loading={updating}>{t`Save`}</Button>}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={category}
        onFinish={(variables) =>
          update({ variables: { input: variables } }).then(() => {
            message.success('Category successfully saved');
            // refresh();
          })
        }
      >
        <Form.Item name="id" className="hidden">
          <input type="hidden" value={category?.id} />
        </Form.Item>
        <Form.Item name="name" rules={[required]} label={t`Category name`}>
          <Input placeholder={t`Woman, Electronic, Smart phone etc`} />
        </Form.Item>
        <Form.Item name="status" rules={[required]} label={t`Status`}>
          <Select placeholder="Select status">
            <Select.Option value={true}>{t`Active`}</Select.Option>
            <Select.Option value={false}>{t`Inactive`}</Select.Option>
          </Select>
        </Form.Item>
        <ImageField imageSrc={category?.image?.url} width={60} height={60} fieldName="image" />
        <ImageField imageSrc={category?.icon?.url} width={60} height={60} fieldName="icon" />
      </Form>
    </Card>
  );
}
