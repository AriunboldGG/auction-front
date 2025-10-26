import React, { useContext, useEffect } from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined,
  ExclamationCircleOutlined,
  MinusCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Divider, Form, Input, InputNumber, message, Modal, Select, Tag } from 'antd';

import Panel from '@/components/template/common/Panel';
import { Status } from '@/gql/graphql';
import { useUserUpdateStatusMutation } from '@/gql/mutation/user/updateUserState.generated';
import { UserContext } from '@/utils/providers';
const { TextArea } = Input;
type Props = {
  close: () => void;
  data: ICellRendererParams['data'];
  visible: boolean;
};

const {} = Select;

export default function ChangeUserStatus({ data, visible, close }: Props) {
  const [update] = useUserUpdateStatusMutation({ context: { upload: true } });
  const [formInstance] = Form.useForm();
  const { user } = useContext(UserContext);
  const targetUserId = data?.id;
  useEffect(() => {
    if (data && visible) {
      formInstance.resetFields();
      formInstance.setFieldsValue(data);
    }
  }, [data, visible]);

  const onFinish = (values: any) => {
    if (!user?.id || !targetUserId) {
      // Show an error message or return early
      message.error('User ID or Target User ID is undefined');
      return;
    }
    // @ts-ignore
    update({
      variables: {
        currentUserId: user?.id,
        targetUserId: targetUserId,
        status: values.status,
        note: values.note,
      },
    }).then(() => {
      message.success('User status updated successfully');
      close();
    });
  };
  return (
    <Modal onCancel={close} title={t`Change user status`} open={visible} onOk={() => formInstance.submit()}>
      <Panel hasHeader>
        {data && (
          <Form key={data.id} onFinish={onFinish} initialValues={data} form={formInstance}>
            <Form.Item label={t`First name`} name="firstName">
              <h3 className="font-bold text-black-2">{data.firstName}</h3>
            </Form.Item>
            <Form.Item label={t`Last name`} name="lastName">
              {/*<Input placeholder="lastName" disabled={true} />*/}
              <h3 className="font-bold text-black-2">{data.lastName}</h3>
            </Form.Item>
            <Form.Item label={t`Citizen ID number`} name="citizenIdNumber">
              {/*<Input placeholder="citizenIdNumber" disabled={true} />*/}
              <h3 className="font-bold text-black-2">{data.citizenIdNumber}</h3>
            </Form.Item>
            <Form.Item label={t`Current limit`} name="currentLimit">
              <InputNumber
                className="font-bold text-black-2"
                disabled={true}
                // addonAfter={data?.region.name == 'Indonesia' ? 'Rp' : '₮'}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
              />
            </Form.Item>
            <Divider />
            <Form.Item label={t`Status`} name="status" rules={[{ required: true, message: t`Required` }]}>
              <Select
                placeholder={t`Choose status`}
                value={data?.status}
                allowClear
                style={{ textTransform: 'uppercase', border: '0px solid white' }}
              >
                <Select.Option value={Status.Active}>
                  <Tag icon={<CheckCircleOutlined />} color="green">{t`Active`}</Tag>
                </Select.Option>
                <Select.Option value={Status.Inactive}>
                  <Tag icon={<MinusCircleOutlined />}>{t`Inactive`}</Tag>
                </Select.Option>
                <Select.Option value={Status.Banned}>
                  <Tag icon={<CloseCircleOutlined />} color="red">{t`Banned`}</Tag>
                </Select.Option>
                <Select.Option value={Status.Suspended}>
                  <Tag icon={<ExclamationCircleOutlined />} color="orange">{t`Suspended`}</Tag>
                </Select.Option>
                <Select.Option value={Status.Pending}>
                  <Tag icon={<SyncOutlined spin />} color="blue">{t`Pending`}</Tag>
                </Select.Option>
                <Select.Option value={Status.Deleted}>
                  <Tag icon={<CloseOutlined />} color="volcano">{t`Deleted`}</Tag>
                </Select.Option>
              </Select>
            </Form.Item>

            <Form.Item label={t`Note`} name="note" rules={[{ required: true, message: 'Required' }]}>
              <TextArea rows={6} placeholder="Note" />
            </Form.Item>
          </Form>
        )}
      </Panel>
    </Modal>
  );
}
