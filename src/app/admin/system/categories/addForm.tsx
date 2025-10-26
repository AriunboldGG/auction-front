import React from 'react';
import { i18n } from '@lingui/core';
import { t } from '@lingui/core/macro';
import { Form, Input, message, Modal, notification } from 'antd';

import { useCategoryCreateMutation } from '@/gql/mutation/category/categoryCreate.generated';
import { required } from '@/utils/rules';

type CategoryFormProps = {
  refresh: () => void;
};

export default function CategoryCreateForm({ refresh }: CategoryFormProps) {
  const [create, { loading }] = useCategoryCreateMutation();
  const [form] = Form.useForm();

  return (
    <Modal
      open
      title={t`Add category`}
      okButtonProps={{ loading }}
      okText={t`Create`}
      cancelText={t`Cancel`}
      onOk={() => form.submit()}
      onCancel={refresh}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={{}}
        onFinish={(variables) => {
          if (i18n.locale !== 'en') {
            notification.open({ message: t`You have to create english category`, type: 'error' });
            return false;
          }
          create({ variables }).then(() => {
            message.success('Category successfully saved');
            refresh();
          });
        }}
      >
        <Form.Item name="name" rules={[required]} label={t`Category name`}>
          <Input placeholder={t`Woman, Electronic, Smart phone etc`} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
