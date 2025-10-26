import React, { useContext } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Form, Input, Modal, notification } from 'antd';

import { useRouter } from '@/components/navigation';
import { useRespondMerchantRequestMutation } from '@/gql/mutation/verification/merchantRequest/respond.generated';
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
  const router = useRouter();
  const [respond, { loading }] = useRespondMerchantRequestMutation();
  return (
    <Modal
      title={t`Verification`}
      onCancel={() => close()}
      open
      destroyOnClose={true}
      footer={
        verification.status === 'pending' &&
        HasPermissionByRoleName(user!, [RoleMatrixEnums['Verification::MerchantRequestBackoffice.update']]) ? (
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
            router.push('/backoffice/system/verification/merchant-request');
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
