import React, { useContext } from 'react';
import { FaTableList } from 'react-icons/fa6';
import { t } from '@lingui/core/macro';
import { App, Button, Checkbox, Form, Modal, notification, Select } from 'antd';

import GraphGrid from '@/components/ag-grid/GraphGrid';
import { MerchantUserRole, MerchantUserStatus } from '@/gql/graphql';
import { useMerchantUserRemoveMutation } from '@/gql/mutation/merchant/merchantUser/merchantUserRemove.generated';
import { useMerchantUserUpdateMutation } from '@/gql/mutation/merchant/merchantUser/merchantUserUpdate.generated';
import { MerchantContext } from '@/utils/providers/MerchantProvider';

export type MerchantUserType = {
  id: string;
  role: MerchantUserRole;
  username?: string;
  user: {
    id: string;
    email: string;
    phone: string;
    username: string;
    lastSignInAt: string;
  };
  store: {
    id: string;
    name: string;
  };
  merchant: {
    id: string;
    name: string;
  };
  status: MerchantUserStatus;
};

type Props = {
  close: () => void;
  data: MerchantUserType;
  visible: boolean;
  userGridRef: React.MutableRefObject<GraphGrid | null>;
};

const merchantRoles: { label: string; value: string }[] = Object.entries(MerchantUserRole).map((status) => ({
  label: status[1],
  value: status[1],
}));

export default function EditUserModal({ userGridRef, data, visible, close }: Props) {
  const [form] = Form.useForm();
  const [update, { loading: updating }] = useMerchantUserUpdateMutation();
  const [remove, { loading: removing }] = useMerchantUserRemoveMutation();
  const { merchant } = useContext(MerchantContext);
  const roleType = Form.useWatch('role', form);

  const updateMerchantUser = async () => {
    try {
      await update({
        variables: {
          id: data.id,
          role: form.getFieldValue('role'),
          storeId: form.getFieldValue('storeId'),
          status: form.getFieldValue('status') ? MerchantUserStatus.Active : MerchantUserStatus.Inactive,
        },
      });
      notification.open({ type: 'success', message: t`User role updated` });
      userGridRef.current?.api.refreshServerSide();
      close();
      // @ts-ignore
    } catch (e: Error) {
      notification.open({ type: 'error', message: e.message });
    }
  };

  const removeMerchantUser = async () => {
    try {
      await remove({
        variables: {
          id: data.id,
        },
      });
      notification.open({ type: 'success', message: t`User removed` });
      userGridRef.current?.api.refreshServerSide({ purge: true });
      close();
      // @ts-ignore
    } catch (e: Error) {
      notification.open({ type: 'error', message: e.message });
    }
  };

  return (
    <App>
      <Modal
        title={t`Edit user of merchant`}
        open={visible}
        destroyOnClose
        onCancel={close}
        footer={[
          <Button key="back" onClick={close}>
            {t`Cancel`}
          </Button>,
          <Button key="submit" type="primary" loading={updating} onClick={updateMerchantUser}>
            {t`Update`}
          </Button>,
        ]}
      >
        {data?.user?.email && (
          <p>
            {t`Email`}: {data?.user?.email}
          </p>
        )}
        {data?.user?.phone && (
          <p>
            {t`Phone`}: {data?.user?.phone}
          </p>
        )}
        {data?.user?.username && (
          <p>
            {t`Username`}: {data?.user?.username}
          </p>
        )}
        {data?.store && (
          <p>
            {t`Store`}: {data?.store?.name}
          </p>
        )}
        {data?.merchant && (
          <p>
            {t`Merchant`}: {data?.merchant?.name}
          </p>
        )}
        <br />

        <Form
          preserve={false}
          layout="vertical"
          requiredMark={false}
          form={form}
          initialValues={{ role: data?.role, storeId: data?.store?.id }}
        >
          <Form.Item name="role" label={<span className="text-black">{t`Role`}</span>}>
            <Select
              size="large"
              placeholder={t`Select a merchant role`}
              className="w-full"
              suffixIcon={<FaTableList />}
              options={merchantRoles}
            />
          </Form.Item>
          {roleType && roleType?.startsWith('store_') && (
            <Form.Item name="storeId">
              <Select
                size="large"
                placeholder={t`Select store`}
                className="w-full"
                suffixIcon={<FaTableList />}
                options={merchant?.stores.map((store) => ({ label: store.name, value: store.id }))}
              />
            </Form.Item>
          )}

          <Form.Item name="status" valuePropName="checked" initialValue={data?.status == MerchantUserStatus.Active}>
            <Checkbox>{t`Is active?`}</Checkbox>
          </Form.Item>

          <p>{t`or`}</p>
          <Button key="submit" type="text" className="mt-4 bg-danger text-gray" loading={removing} onClick={removeMerchantUser}>
            {t`Remove user`}
          </Button>
        </Form>
      </Modal>
    </App>
  );
}
