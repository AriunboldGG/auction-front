import React, { useState } from 'react';
i
import { Form, Input, Modal, notification } from 'antd';

import { CountriesField } from '@/components/form/fields/countrySelect';
import { DistrictField } from '@/components/form/fields/districtSelect.tsx';
import { QuarterField } from '@/components/form/fields/quarterSelect.tsx';
import { StateField } from '@/components/form/fields/statetSelect.tsx';
import { useAddressCreateMutation } from '@/gql/mutation/address/create.generated';
import { required } from '@/utils/rules';

type Props = {
  ownerId: string;
  close: () => void;
};

export default function AddressForm({ ownerId, close }: Props) {
  const [create, { loading }] = useAddressCreateMutation();
  const [form] = Form.useForm();
  const [countryId, setCountryId] = useState<string>('');
  const [stateId, setStateId] = useState<string>('');
  const [districtId, setDistrictId] = useState<string>('');
  const [quarterId, setQuarterId] = useState<string>('');
  return (
    <Modal open onCancel={close} okButtonProps={{ loading }} onOk={() => form.submit()}>
      <Form
        layout="vertical"
        form={form}
        onFinish={(variables) => {
          create({ variables: { input: variables } }).then(() => {
            notification.success({ message: 'Address submited' });
            close();
          });
        }}
      >
        <Form.Item name="ownerId" initialValue={ownerId} hidden></Form.Item>
        <Form.Item name="countryId" label={t`Country`} rules={[required]}>
          <CountriesField onSelectItem={(id) => setCountryId(id)} />
        </Form.Item>
        {countryId && (
          <Form.Item name="stateId" label={t`Country state`} rules={[required]}>
            <StateField
              countryId={countryId}
              onSelectItem={(id, name) => {
                setStateId(id);
                form.setFieldValue('state', name);
              }}
            />
          </Form.Item>
        )}
        {stateId && (
          <Form.Item name="districtId" label={t`District`} rules={[required]}>
            <DistrictField
              stateId={stateId}
              onSelectItem={(id, name) => {
                setDistrictId(id);
                form.setFieldValue('city', name);
              }}
            />
          </Form.Item>
        )}
        {districtId && (
          <Form.Item name="quarterId" label={t`Quarter`} rules={[required]}>
            <QuarterField
              districtId={districtId}
              onSelectItem={(id, name) => {
                setQuarterId(id);
                form.setFieldValue('quarterName', name);
              }}
            />
          </Form.Item>
        )}
        {quarterId && (
          <>
            <Form.Item name="street" label={t`Street`}>
              <Input placeholder={t`Street`} />
            </Form.Item>
            <Form.Item name="what3words" label={t`What 3 words`}>
              <Input placeholder={t`What 3 words`} />
            </Form.Item>
            <Form.Item name="apartment" label={t`Apartment`} rules={[required]}>
              <Input placeholder={t`Apartment`} />
            </Form.Item>
            <Form.Item name="address" label={t`Address detail`} rules={[required]}>
              <Input.TextArea rows={5} placeholder={t`Address detail`} />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
}
