import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, message, Modal } from 'antd';

import { useUserRoleCreateMutation } from '@/gql/mutation/userRole/userRoleCreate.generated';
import { required } from '@/utils/rules';

type Props = {
  close: () => void;
};

export default function RoleForm({ close }: Props) {
  const [create, { loading: creating }] = useUserRoleCreateMutation();
  const [form] = Form.useForm();
  return (
    <Modal title={t`Category form`} open onOk={() => form.submit()} onCancel={close} okButtonProps={{ loading: creating }}>
      <Form
        layout="vertical"
        form={form}
        onFinish={(variables) => {
          create({ variables: { input: variables } }).then(() => {
            message.success('User role successfully saved');
            close();
          });
        }}
      >
        <Form.Item name="name" rules={[required]} label={t`Role name`}>
          <Input placeholder={t`Woman, Electronic, Smart phone etc`} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
