'use client';
import React, { useEffect } from 'react';
import { IoLink, IoLogoFacebook, IoLogoInstagram } from 'react-icons/io5';
i
import { Checkbox, Form, Input, InputNumber, Select } from 'antd';
import dayjs from 'dayjs';

import { Contract, ContractStatus } from '@/gql/graphql';
import { email, required, url } from '@/utils/rules';

// eslint-disable-next-line import/no-unresolved
import { DayjsDatePicker } from '.';
type MerchantAndStoreSharedFieldsProps = {
  disabled: boolean;
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  formObject: any;
};

const { Option } = Select;

export function MerchantAndStoreSharedFields({ disabled, formObject }: MerchantAndStoreSharedFieldsProps) {
  const [form] = Form.useForm();

  // Sync form fields with initial formObject data
  useEffect(() => {
    if (formObject) {
      form.setFieldsValue({
        contractCreateDate: formObject.contractCreateDate ? dayjs(formObject.contractCreateDate) : null,
        contractEndDate: formObject.contractEndDate ? dayjs(formObject.contractEndDate) : null,
        contractExtensionDate: formObject.contractExtensionDate ? dayjs(formObject.contractExtensionDate) : null,
        ...formObject, // Set other form values if needed
      });
    }
  }, [formObject, form]);

  // Handle changes for contractCreateDate
  const handleDateChange = (date: string | number | Date | dayjs.Dayjs | null | undefined) => {
    if (date) {
      const createDate = dayjs(date);

      // Automatically calculate and set end and extension dates
      const endDate = createDate.add(3, 'year');
      const extensionDate = createDate.add(6, 'year');

      // Update the form fields using Ant Design's setFieldsValue
      form.setFieldsValue({
        contractCreateDate: createDate,
        contractEndDate: endDate,
        contractExtensionDate: extensionDate,
      });
    }
  };

  // console.log("formValues", formValues)
  return (
    <>
      {/*<WorkingHourComponent/>*/}
      <div className="flex flex-row gap-5">
        <Form.Item
          className="flex-1"
          label={t`Contract number`}
          name="contractNumber"
          // rules={[{ required: true, message: 'Required' }]}
        >
          <Input placeholder="Contract number" disabled={!disabled} />
        </Form.Item>
        {/*<Form.Item className="flex-1" label={t`Contractor name`} name="contractorName">*/}
        {/*  <Input placeholder={t`Contractor name`} />*/}
        {/*</Form.Item>*/}
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item
          className="flex-1"
          label={t`Registration number`}
          name="register"
          rules={[{ required: true, message: `${t`Registration number`} ${t`required`}` }]}
        >
          <Input placeholder={t`Registration number`} disabled={!disabled} />
        </Form.Item>
        <Form.Item
          label={t`Name`}
          className="flex-1"
          name="name"
          rules={[{ required: true, message: `${t`Name`} ${t`required`}` }]}
        >
          <Input placeholder="Nike" disabled={!disabled} />
        </Form.Item>
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item
          className="flex-1"
          label={t`Contract type`}
          name="contractType"
          initialValue={Contract.Individual}
          rules={[{ required: true, message: `${t`Contract type`} ${t`required`}` }]}
        >
          <Select placeholder={t`Select contract type`} allowClear disabled={!disabled}>
            <Option value={Contract.Individual}>{t`Individual`}</Option>
            <Option value={Contract.Company}>{t`Company`}</Option>
          </Select>
        </Form.Item>
        <Form.Item
          className="flex-1"
          label={t`Contract status`}
          name="contractStatus"
          initialValue={ContractStatus.Active}
          rules={[{ required: true, message: `${t`Contract status`} ${t`required`}` }]}
        >
          <Select placeholder={t`Choose status`} allowClear disabled={!disabled}>
            <Option value={ContractStatus.Active}>{t`Active`}</Option>
            <Option value={ContractStatus.Inactive}>{t`Inactive`}</Option>
          </Select>
        </Form.Item>
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item
          className="flex-grow"
          label={t`Contract created date`}
          name="contractCreateDate"
          initialValue={dayjs()}
          rules={[{ required: true, message: 'Required' }]}
        >
          <DayjsDatePicker
            value={form.getFieldValue('contractCreateDate') || null}
            placeholder={t`Contract created date`}
            onChange={handleDateChange}
            disabled={!disabled}
          />
        </Form.Item>

        <Form.Item
          className="flex-grow"
          label={t`Contract expire date`}
          name="contractEndDate"
          initialValue={dayjs().add(3, 'year')}
          rules={[{ required: true, message: 'Required' }]}
        >
          <DayjsDatePicker
            // value={form.getFieldValue('contractEndDate') || null}
            value={form.getFieldValue('contractCreateDate') || dayjs().add(3, 'year').toDate()}
            placeholder={form.getFieldValue('contractCreateDate')}
            disabled={!disabled}
          />
        </Form.Item>

        <Form.Item
          className="flex-grow"
          label={t`Contract extension date`}
          name="contractExtensionDate"
          initialValue={dayjs().add(6, 'year')}
        >
          <DayjsDatePicker
            value={form.getFieldValue('contractExtensionDate') || null}
            placeholder={t`Extension date`}
            disabled={!disabled}
          />
        </Form.Item>
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item
          name="feePercent"
          rules={[{ required: true, message: `${t`Fee percent`} ${t`required`}` }]}
          label={t`Fee percent`}
          className="flex-1"
        >
          <InputNumber min={1} max={99} suffix="%" placeholder={t`Fee percent`} disabled={!disabled} className="w-full" />
        </Form.Item>
        <Form.Item
          name="settlementDay"
          rules={[{ required: true, message: `${t`Settlement day`} ${t`required`}` }]}
          label={t`Settlement day`}
          className="flex-1"
        >
          <InputNumber min={0} max={31} placeholder={t`Settlement day`} disabled={!disabled} className="w-full" />
        </Form.Item>
      </div>
      <Form.Item
        label={t`Description`}
        name="description"
        rules={[{ required: true, message: `${t`Description`} ${t`required`}` }]}
      >
        <Input.TextArea rows={5} placeholder="Description" disabled={!disabled} />
      </Form.Item>
      <Form.Item label={t`Address`} name="address" rules={[{ required: true, message: `${t`Address`} ${t`required`}` }]}>
        <Input.TextArea rows={5} placeholder="Address" disabled={!disabled} />
      </Form.Item>
      <Form.Item name="timetable" rules={[required]} label="Time table" initialValue="Monday - Sunday 10:00 - 20:00">
        <Input.TextArea rows={3} placeholder="Monday - Sunday 09:00 - 18:00" disabled={!disabled} />
      </Form.Item>
      <Form.Item label={t`Phone`} name="phone">
        <Input placeholder="Phone" disabled={!disabled} />
      </Form.Item>
      <Form.Item label={t`Email`} name="email" rules={[email]}>
        <Input placeholder="Merchant's email" disabled={!disabled} />
      </Form.Item>
      <div className="flex flex-row gap-5">
        <Form.Item className="flex-1" label={t`Signatory name`} name="signatureName">
          <Input placeholder={t`Signatory name`} />
        </Form.Item>
        <Form.Item className="flex-1" label={t`Signatory's position`} name="signaturePosition">
          <Input placeholder={t`Signatory's position`} />
        </Form.Item>
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item className="flex-1" label={t`Signatory's email`} name="signatureEmail">
          <Input placeholder={t`Signatory's email`} />
        </Form.Item>

        <Form.Item className="flex-1" label={t`Signatory's phone number`} name="signaturePhone">
          <Input placeholder={t`Signatory's phone number`} />
        </Form.Item>
      </div>
      <div className="flex flex-row gap-5">
        <Form.Item name="isLockSpc" valuePropName="checked">
          <Checkbox disabled={!disabled}>{t`Lock SPC?`}</Checkbox>
        </Form.Item>
        <Form.Item name="isOnlyPremium" valuePropName="checked">
          <Checkbox disabled={!disabled}>{t`Only for premium users?`}</Checkbox>
        </Form.Item>
        <Form.Item name="isShow" valuePropName="checked">
          <Checkbox disabled={!disabled}>{t`Is show?`}</Checkbox>
        </Form.Item>
      </div>

      <Form.Item name={['socialProfiles', 'facebook']} label={t`Facebook link`}>
        <Input suffix={<IoLogoFacebook />} placeholder="https://facebook.com/" disabled={!disabled} />
      </Form.Item>
      <Form.Item name={['socialProfiles', 'instagram']} label={t`Instagram link`}>
        <Input suffix={<IoLogoInstagram />} placeholder="https://instagram.com/" disabled={!disabled} />
      </Form.Item>
      <Form.Item name={['socialProfiles', 'website']} label={t`Web site url`}>
        <Input suffix={<IoLink />} placeholder="https://example.com/wsLink" disabled={!disabled} />
      </Form.Item>
      <Form.Item name="socialProfiles" className="hidden">
        <Input type="hidden" />
      </Form.Item>
      <Form.Item name="webhook" label={t`Webhook call back link`} rules={[url]}>
        <Input suffix={<IoLink />} placeholder="https://example.com/reciewInvoiceResponse" disabled={!disabled} />
      </Form.Item>
    </>
  );
}
