import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, Modal, notification, Select } from 'antd';

import { Tag } from '@/gql/graphql';
import { useTagCreateMutation } from '@/gql/mutation/merchant/tag/tagCreate.generated';
import { useTagUpdateMutation } from '@/gql/mutation/merchant/tag/tagUpdate.generated';
import { required } from '@/utils/rules';

type CategoryFormProps = {
  tag: Tag;
  close: () => void;
};

export default function TagForm({ tag, close }: CategoryFormProps) {
  const [create, { loading: creating }] = useTagCreateMutation();
  const [update, { loading: updating }] = useTagUpdateMutation();
  const [form] = Form.useForm();
  return (
    <Modal title={t`Tag form`} open onOk={() => form.submit()} onCancel={close} okButtonProps={{ loading: creating || updating }}>
      <Form
        layout="vertical"
        form={form}
        initialValues={tag}
        onFinish={(variables) =>
          (tag?.id ? update({ variables: { input: variables } }) : create({ variables: { input: variables } })).then(() => {
            notification.success({ message: 'Tag successfully saved' });
            close();
          })
        }
      >
        {tag?.id && (
          <Form.Item name="id" className="hidden">
            <input type="hidden" value={tag?.id} />
          </Form.Item>
        )}
        <Form.Item name="name" rules={[required]} label={t`Tag name`}>
          <Input placeholder={t`Recommended, popular etc...`} />
        </Form.Item>
        <Form.Item name="status" rules={[required]} label={t`Status`}>
          <Select placeholder="Select status">
            <Select.Option value={true}>{t`Active`}</Select.Option>
            <Select.Option value={false}>{t`Inactive`}</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="position" rules={[required]} label={t`Sort`}>
          <InputNumber type="number" min={1} placeholder={t`Accept only number`} className="w-full" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
