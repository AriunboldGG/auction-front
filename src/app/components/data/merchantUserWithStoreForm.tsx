import React, { useContext, useEffect, useState } from 'react';
i
import { Form, Input, message, Modal, Radio, Select } from 'antd';
import { RadioChangeEvent } from 'antd/lib';

import { InvitationStatus, MerchantUserRole, MerchantUserStatus } from '@/gql/graphql';
import { useMerchantUserInviteMutation } from '@/gql/mutation/invitation/inviteEmployee.generated';
import { useGetInvitationsLazyQuery } from '@/gql/query/invitation/invitations.generated';
import { HasPermissionByRoleName, HasRegionRole, IsAdmin, IsManagerOnMerchant, IsStoreManager } from '@/utils/helper';
import { UserContext } from '@/utils/providers';
import { required } from '@/utils/rules';

import { RoleMatrixEnums } from '../../../permissions_enum';
import { StoreField } from '../form/fields/storeSelect';

const { Option } = Select;

type MerchantUserFormProps = {
  merchantId: string;
  close: () => void;
};

export enum InviteUserRole {
  Merchant = 'Merchant',
  Store = 'Store',
}

export default function MerchantUserForm({ merchantId, close }: MerchantUserFormProps) {
  const [form] = Form.useForm();
  const { user } = useContext(UserContext);
  const [invite, { loading }] = useMerchantUserInviteMutation();
  const [inviteType, setInviteType] = useState(InviteUserRole.Merchant);
  const [isAvailableRole, setIsAvailableRole] = useState(false);
  const [getInvitations] = useGetInvitationsLazyQuery();

  useEffect(() => {
    if (user) {
      checkRoleMatrix();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const checkRoleMatrix = () => {
    if (
      user &&
      (IsAdmin(user) ||
        IsManagerOnMerchant(user, merchantId) ||
        (HasRegionRole(user) && HasPermissionByRoleName(user, [RoleMatrixEnums['Merchant::User.update']])))
    )
      setIsAvailableRole(true);
    else setIsAvailableRole(false);
  };

  const checkInvitationExists = async (email: string) => {
    const invitations = await getInvitations({
      variables: {
        filter: {
          email: { eq: email },
          status: { eq: InvitationStatus.Pending },
        },
      },
    });
    // @ts-ignore
    return invitations?.data?.employeeInvitations?.totalCount > 0;
  };

  return (
    <Modal
      title={t`Invite user`}
      open
      onOk={form.submit}
      onCancel={close}
      okText={t`Invite`}
      cancelText={t`Cancel`}
      width={500}
      confirmLoading={loading}
    >
      <Form
        form={form}
        initialValues={{
          merchantId: merchantId,
          status: MerchantUserStatus.Active,
        }}
        layout="vertical"
        onFinish={async (variables) => {
          if (await checkInvitationExists(variables.email)) {
            message.error(t`Pending invitation already exists`);
            close();
            return;
          }

          invite({ variables }).then(() => {
            close();
            message.success(t`User successfully invited`);
          });
        }}
      >
        <Form.Item name="merchantId" className="hidden">
          <Input type="hidden" />
        </Form.Item>
        <Form.Item name="email" label={t`Email address`} rules={[required]}>
          <Input type="email" placeholder="john@example.com" />
        </Form.Item>
        {isAvailableRole && (
          <Radio.Group
            className="mb-3"
            onChange={(e: RadioChangeEvent) => {
              if (e.target.value === InviteUserRole.Merchant) {
                form.setFieldValue('role', MerchantUserRole.MerchantManager);
              } else {
                form.setFieldValue('role', MerchantUserRole.StoreSeller);
              }
              setInviteType(e.target.value);
            }}
            value={inviteType}
            size="large"
          >
            <Radio value={InviteUserRole.Merchant}>{InviteUserRole.Merchant}</Radio>
            <Radio value={InviteUserRole.Store}>{InviteUserRole.Store}</Radio>
          </Radio.Group>
        )}
        {(inviteType === InviteUserRole.Store || IsStoreManager(user, merchantId)) && (
          <>
            <Form.Item name="storeId" label="Store" rules={[required]}>
              <StoreField merchantId={merchantId} />
            </Form.Item>
            <Form.Item name="role" label={t`Choose role`} rules={[required]}>
              <Select placeholder={t`Choose role`}>
                <Option value={MerchantUserRole.StoreManager}>{t`Manager`}</Option>
                <Option value={MerchantUserRole.StoreSeller}>{t`Seller`}</Option>
              </Select>
            </Form.Item>
          </>
        )}
        {inviteType === InviteUserRole.Merchant && isAvailableRole && (
          <>
            <Form.Item name="role" label={t`Choose role`} rules={[required]}>
              <Select placeholder={t`Choose role`}>
                <Option value={MerchantUserRole.MerchantManager}>{t`Manager`}</Option>
              </Select>
            </Form.Item>
          </>
        )}
        <Form.Item name="status" label={t`Choose status`} rules={[required]}>
          <Select placeholder={t`Choose status`}>
            <Option value={MerchantUserStatus.Active}>{t`Active`}</Option>
            <Option value={MerchantUserStatus.Inactive}>{t`Inactive`}</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
}
