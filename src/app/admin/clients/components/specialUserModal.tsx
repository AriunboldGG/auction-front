import { t } from '@lingui/core/macro';
import { Form, Input, Modal, notification } from 'antd';

import { useUserUpdateMutation } from '@/gql/mutation/user/userUpdate.generated';

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any;
  close: () => void;
};

export default function SpecialUserModal({ user, close }: Props) {
  const [form] = Form.useForm();
  const [update, { loading }] = useUserUpdateMutation();
  return (
    <Modal open onCancel={close} okButtonProps={{ loading: loading }} onOk={() => form.submit()}>
      <Form
        form={form}
        initialValues={user}
        onFinish={(variables) => {
          update({ variables: { input: { isSpecial: !user.isSpecial, ...variables } } }).then(() => {
            notification.success({ message: t`User updated` });
            close();
          });
        }}
      >
        <Form.Item name="id" hidden />
        <Form.Item name="auditComment">
          <Input.TextArea placeholder={t`Description`} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
