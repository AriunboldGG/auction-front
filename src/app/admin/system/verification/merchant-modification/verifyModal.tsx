import React, { useContext } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, Modal, notification } from 'antd';

import { useRespondMerchantRequestBackofficeMutation } from '@/gql/mutation/verification/merchantRequestBackoffice/respond.generated';
import { HasPermissionByRoleName } from '@/utils/helper';
import { UserContext } from '@/utils/providers';
import { required } from '@/utils/rules';

import { RoleMatrixEnums } from '../../../../../../../permissions_enum';

type Props = {
  verification: any;
  close: () => void;
};

export default function VerifyModal({ verification, close }: Props) {
  const { user } = useContext(UserContext);
  const [form] = Form.useForm();
  const [respond, { loading }] = useRespondMerchantRequestBackofficeMutation();
  return (
    <Modal
      title={t`Verification`}
      onCancel={() => close()}
      open
      footer={
        verification.status === 'pending' &&
        HasPermissionByRoleName(user!, [RoleMatrixEnums['Verification::MerchantRequest.update']]) ? (
          <div className="flex flex-row justify-between gap-3">
            <Button onClick={() => close()} className="w-1/2">{t`Cancel`}</Button>
            <Button loading={loading} onClick={() => form.submit()} type="primary" className="w-1/2">{t`Verify`}</Button>
          </div>
        ) : (
          <></>
        )
      }
    >
      <Form
        form={form}
        initialValues={verification}
        layout="vertical"
        onFinish={(values) => {
          respond({ variables: { input: { respond: 'verified', ...values } } }).then(() => {
            notification.success({ message: t`Verification submitted` });
            close();
          });
        }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>
        <Form.Item name="respondReason" rules={[required]} label={t`Respond reason`}>
          <Input.TextArea rows={10} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
