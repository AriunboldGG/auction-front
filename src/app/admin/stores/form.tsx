'use client';
import React, { useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Checkbox, Form, Input, message, Select } from 'antd';
import { useSearchParams } from 'next/navigation';

import { MerchantAndStoreSharedFields, MerchantField } from '@/components/form/fields';
import { CategoryField } from '@/components/form/fields/categorySelect';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { Account } from '@/gql/graphql';
import { useStoreCreateMutation } from '@/gql/mutation/store/storeCreate.generated';
import { useStoreUpdateMutation } from '@/gql/mutation/store/storeUpdate.generated';
import { useGetBankAccountsLazyQuery } from '@/gql/query/bankAccount/bankAccounts.generated';
import { useGetLoanProductsQuery } from '@/gql/query/loanProducts/loanProducts.generated';
import { formatGidToInt } from '@/utils/helper';
import { required } from '@/utils/rules';

// import AddressFromWithoutModel from './../../../../components/form/addressFromWithoutModel';
import StoreLocation from './StoreLocation';

type StoreFormProps = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  store?: any;
};

export default function StoreForm({ store }: StoreFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [create, { loading: creating }] = useStoreCreateMutation();
  const [update, { loading: updating }] = useStoreUpdateMutation();
  const [getBankAccounts] = useGetBankAccountsLazyQuery();

  const isUpdate = store?.id ? true : false;
  const [selectedMerchantId, setSelectedMerchantId] = useState<string | undefined>(store?.merchantId);
  const [merchantBankAccounts, setMerchantBankAccounts] = useState<Account[]>([]);
  const [form] = Form.useForm();
  const [isUpdateSharedFields, setIsUpdateSharedFields] = useState<boolean>(false);
  const { data: productsData, loading } = useGetLoanProductsQuery();
  const referer = searchParams.get('referer');

  useEffect(() => {
    if (selectedMerchantId) {
      getBankAccounts({
        variables: {
          filter: {
            ownerType: { eq: 'Merchant::Merchant' },
            ownerId: { eq: formatGidToInt(selectedMerchantId).toString() },
          },
        },
      }).then((res) => {
        if (res.data?.bankAccounts.nodes) {
          // @ts-ignore
          setMerchantBankAccounts(res.data.bankAccounts.nodes);
        }
      });
    }
  }, [selectedMerchantId, getBankAccounts]);

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const submit = (variables: any) => {
    if (isUpdate) {
      update({ variables: { input: variables } }).then(() => {
        if (referer === 'merchant') router.push(`/backoffice/merchants/detail/${selectedMerchantId}`);
        else router.push('/backoffice/stores');
        message.success('Store successfully updated', 3);
      });
    } else {
      create({ variables: { input: variables } }).then(() => {
        if (referer === 'merchant') router.push(`/backoffice/merchants/detail/${selectedMerchantId}`);
        else router.push('/backoffice/stores');
        message.success('Store successfully submited', 3);
      });
    }
  };

  const handleStoreLocationChange = (lat: GLfloat, lng: GLfloat) => {
    form.setFieldValue('latitude', lat);
    form.setFieldValue('longitude', lng);
  };

  {
    useEffect(() => {
      if (productsData?.loanProducts?.nodes) {
        form.setFieldsValue({
          availableProductIds: productsData.loanProducts.nodes.map((product) => formatGidToInt(product.id)),
        });
      }
    }, [productsData, form]);
  }

  // @ts-ignore
  return (
    <div className="mx-auto w-full xl:w-[960px] 2xl:w-[1200px]">
      <Form onFinish={(variables) => submit(variables)} layout="vertical" className="m-0 p-0" initialValues={store} form={form}>
        {isUpdate && (
          <Form.Item name="id" className="hidden">
            <Input type="hidden" />
          </Form.Item>
        )}
        <PageHeader
          title={isUpdate ? t`Edit store` : t`Add store`}
          hasBackBtn
          rightSection={
            <div className="flex flex-row gap-2">
              <Button onClick={() => router.back()}>{t`Cancel`}</Button>
              <Button type="primary" htmlType="submit" loading={creating || updating}>
                {t`Submit`}
              </Button>
            </div>
          }
        />
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex flex-1 flex-col gap-5">
            <Panel hasHeader title={t`Choose merchant`}>
              <Form.Item name="merchantId" rules={[required]} label={t`Which merchant's store?`}>
                <MerchantField
                  placeholder={t`Choose merchant`}
                  value={store?.merchantId ? store?.merchantId : null}
                  onSelectItem={(merchant) => {
                    if (merchant) {
                      form.setFieldValue('feePercent', merchant.feePercent);
                      form.setFieldValue('transferDelay', merchant.transferDealy);
                      form.setFieldValue('isLockSpc', merchant.isLockSpc);
                      form.setFieldValue('isOnlyPremium', merchant.isOnlyPremium);
                      form.setFieldValue('isShow', merchant.isShow);
                      form.setFieldValue('isActive', merchant.isActive);
                      form.setFieldValue('fbLink', merchant.fbLink);
                      form.setFieldValue('igLink', merchant.igLink);
                      form.setFieldValue('webHook', merchant.webHook);
                      form.setFieldValue('wsLink', merchant.wsLink);
                      form.setFieldValue('merchantId', merchant.id);
                      form.setFieldValue('categoryId', merchant.categoryId);
                      form.setFieldValue('contractNumber', merchant.contractNumber);
                      form.setFieldValue('register', merchant.register);
                      form.setFieldValue('contractType', merchant.contractType);
                      form.setFieldValue('contractStatus', merchant.contractStatus);
                      form.setFieldValue('contractCreateDate', merchant.contractCreateDate);
                      form.setFieldValue('contractEndDate', merchant.contractEndDate);
                      form.setFieldValue('contractExtensionDate', merchant.contractExtensionDate);
                      form.setFieldValue('settlementDay', merchant.settlementDay);
                      if (!isUpdate) form.setFieldValue('name', merchant.name);
                      form.setFieldValue('description', merchant.description);
                      form.setFieldValue('phone', merchant.phone);
                      form.setFieldValue('email', merchant.email);
                      form.setFieldValue('address', merchant.address);
                      form.setFieldValue('timetable', merchant.timetable);
                      setSelectedMerchantId(merchant.id);
                    }
                  }}
                />
              </Form.Item>
            </Panel>
            <Panel hasHeader title={t`Store's fields`}>
              <Form.Item name="name" rules={[required]} label={t`Store name`}>
                <Input placeholder="Nike store" />
              </Form.Item>
              <Form.Item name="isActive" valuePropName="checked" initialValue={store?.isActive}>
                <Checkbox>{t`Is store active?`}</Checkbox>
              </Form.Item>
            </Panel>
            <Panel hasHeader title={t`Available loan products`}>
              <Form.Item
                name="availableProductIds"
                rules={[required]}
                initialValue={productsData?.loanProducts?.nodes.map((product) => formatGidToInt(product.id)) || []}
              >
                <Select mode="multiple" loading={loading}>
                  {productsData?.loanProducts?.nodes.map((product) => (
                    <Select.Option key={product.id} value={formatGidToInt(product.id)}>
                      {product.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Panel>

            <Panel title="Main category" hasHeader>
              <Form.Item name="categoryId">
                <CategoryField
                  defaultSelectedKeys={store?.categoryId ? [formatGidToInt(store?.categoryId!)] : []}
                  onSelect={(e) => form.setFieldValue('categoryId', e[0])}
                />
              </Form.Item>
            </Panel>
            {merchantBankAccounts.length > 0 && (
              <Panel hasHeader title={t`Select bank accounts from merchant`}>
                <Form.Item name="bankAccountId" rules={[required]} label={t`Bank account`}>
                  <Select
                    value={store?.bankAccountId ? store?.bankAccountId : undefined}
                    options={merchantBankAccounts.map((account) => ({
                      label: `${account.bank.name} - ${account.number}`,
                      value: formatGidToInt(account.id),
                    }))}
                  />
                </Form.Item>
              </Panel>
            )}
            <Panel title={t`Store location`} hasHeader>
              <Form.Item name="latitude" className="hidden">
                <Input type="hidden" />
              </Form.Item>
              <Form.Item name="longitude" className="hidden">
                <Input type="hidden" />
              </Form.Item>
              {/*<AddressFromWithoutModel/>*/}
              <StoreLocation
                locationOnChange={handleStoreLocationChange}
                height={500}
                lat={store?.latitude}
                lng={store?.longitude}
                getAddress={(address) => form.setFieldValue('address', address)}
              />
            </Panel>
          </div>
          <div className="flex w-full flex-col gap-5 lg:flex-1">
            <Panel
              title={t`Fields from merchant`}
              hasHeader
              headerRight={
                <div>
                  <Button
                    onClick={() => setIsUpdateSharedFields(!isUpdateSharedFields)}
                    type={isUpdateSharedFields ? 'text' : 'default'}
                    size="small"
                  >
                    {isUpdateSharedFields ? t`Cancel` : t`Edit`}
                  </Button>
                </div>
              }
            >
              <MerchantAndStoreSharedFields disabled={isUpdateSharedFields} formObject={store} />
            </Panel>
          </div>
        </div>
        <div className="mt-5 flex flex-row justify-end gap-2">
          <Button onClick={() => router.back()}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={creating || updating}>
            {t`Submit`}
          </Button>
        </div>
      </Form>
    </div>
  );
}
