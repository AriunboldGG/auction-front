import { useEffect, useState } from 'react';
import * as React from 'react';
import { FaEye } from 'react-icons/fa6';
import { t } from '@lingui/core/macro';
import { Col, Form, Input, message, Modal, notification, Row } from 'antd';

import { useB2bUserCreateMutation } from '@/gql/mutation/user/b2b/b2bCreate.generated';
import { useB2bUserUpdateMutation } from '@/gql/mutation/user/b2b/b2bUpdate.generated';
import { useVatPayerInfoQuery } from '@/gql/query/ebarimt/vatPayerInfo.generated';
import { useDebounce } from '@/utils/helper';
import { required } from '@/utils/rules';

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any;
  close: () => void;
};

export default function AddB2bUser({ user, close }: Props) {
  const [form] = Form.useForm();
  const [create, { loading }] = useB2bUserCreateMutation();
  const [update, { loading: updating }] = useB2bUserUpdateMutation();
  const [showPass, setShowPass] = useState(false);
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, loading: fetching } = useVatPayerInfoQuery({
    variables: { registerNumber: debouncedSearch },
    fetchPolicy: 'network-only',
    skip: !debouncedSearch,
  });

  useEffect(() => {
    if (data?.vatPayerInfo?.data?.name) {
      form.setFieldValue('firstName', data?.vatPayerInfo?.data?.name);
    } else if (data?.vatPayerInfo?.status === 500) {
      message.warning(data?.vatPayerInfo?.msg);
    }
  }, [data, form]);

  return (
    <Modal open okButtonProps={{ loading: loading || updating }} onCancel={close} onOk={() => form.submit()} width={1200}>
      <Form
        form={form}
        initialValues={user}
        layout="vertical"
        onFinish={(variables) => {
          if (variables?.id) {
            update({ variables: { input: variables } }).then(() => {
              notification.success({ message: t`B2B user updated` });
              close();
            });
          } else {
            create({ variables: { input: variables } }).then(() => {
              notification.success({ message: t`B2B user created` });
              close();
            });
          }
        }}
      >
        <Form.Item hidden name="id">
          <input type="hidden" />
        </Form.Item>
        <Row gutter={20}>
          <Col span={12}>
            <h3 className="mb-4 text-lg">{t`User info`}</h3>
            <Form.Item name="citizenIdNumber" label={t`Citizen ID number`} rules={[required]}>
              <Input placeholder={t`Citizen ID number`} onChange={(e) => setSearch(e.target.value)} />
            </Form.Item>
            <Form.Item name="firstName" label={t`Organization name`} rules={[required]}>
              <Input placeholder={t`Organization name`} prefix={fetching ? 'Loading' : ''} />
            </Form.Item>
            <Form.Item name="email" label={t`Email`} rules={[required]}>
              <Input type="email" placeholder={t`Email`} />
            </Form.Item>
            {!user?.id && (
              <Form.Item name="password" label={t`Password`} rules={[required]}>
                <Input
                  type={showPass ? 'text' : 'password'}
                  placeholder={t`Password`}
                  suffix={<FaEye onClick={() => setShowPass(!showPass)} />}
                />
              </Form.Item>
            )}
            <Form.Item name="phone" label={t`Phone`} rules={[required]}>
              <Input type="phone" placeholder={t`Phone`} />
            </Form.Item>
            <Form.Item name="note" label={t`Note`} rules={[required]}>
              <Input.TextArea rows={5} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <h3 className="mb-4 text-lg">{t`Contact person`} 1</h3>
            <Form.Item name={['b2bContacts', 0, 'name']} label={t`First name last name`} rules={[required]}>
              <Input placeholder={t`First name last name`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 0, 'position']} label={t`Position`} rules={[required]}>
              <Input placeholder={t`Position`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 0, 'citizenIdNumber']} label={t`Citizen ID number`} rules={[required]}>
              <Input placeholder={t`Citizen ID number`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 0, 'email']} label={t`Email`} rules={[required]}>
              <Input type="email" placeholder={t`Email`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 0, 'phone']} label={t`Phone`} rules={[required]}>
              <Input type="phone" placeholder={t`Phone`} />
            </Form.Item>
            <h3 className="mb-4 text-lg">{t`Contact person`} 2</h3>
            <Form.Item name={['b2bContacts', 1, 'name']} label={t`First name last name`} rules={[required]}>
              <Input placeholder={t`First name last name`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 1, 'position']} label={t`Position`} rules={[required]}>
              <Input placeholder={t`Position`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 1, 'citizenIdNumber']} label={t`Citizen ID number`} rules={[required]}>
              <Input placeholder={t`Citizen ID number`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 1, 'email']} label={t`Email`} rules={[required]}>
              <Input type="email" placeholder={t`Email`} />
            </Form.Item>
            <Form.Item name={['b2bContacts', 1, 'phone']} label={t`Phone`} rules={[required]}>
              <Input type="phone" placeholder={t`Phone`} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}
