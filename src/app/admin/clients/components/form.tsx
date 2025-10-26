import React from 'react';
import { Button, Col, Empty, Form, Input, InputNumber, message, Row, Select } from 'antd';

import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Education, MaritalStatus, NumberOfChildren, StartingPeriod } from '@/gql/graphql';
import { useKycUpdateForIndonesiaMutation } from '@/gql/mutation/user/userUpdateKycForIndonesia.generated';
import { enumStringToReadable } from '@/utils/helper/enumStringToReadable';
type UserFormProps = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  user: any;
};

export default function UserForm({ user }: UserFormProps) {
  const router = useRouter();
  const [form] = Form.useForm();

  const [update] = useKycUpdateForIndonesiaMutation({ context: { upload: true } });

  const userKyc = user?.user?.kycs?.[0];
  const submit = (variables: any) => {
    variables.id = user?.user?.kycs?.[0].id;
    let user_id = user?.user?.id;
    update({ variables }).then(() => {
      router.push(`/backoffice/clients/detail/${user_id}`);
      message.success('User successfully updated', 3);
    });
  };

  const fields = [
    'education',
    'maritalStatus',
    'numberOfChildren',
    'startingPeriod',
    'companyAddress',
    'companyName',
    'department',
    'industry',
    'position',
    'salaryIncome',
  ];
  const fieldLabels: { [key: string]: string } = {
    education: 'Education Level',
    maritalStatus: 'Marital Status',
    numberOfChildren: 'Number of Children',
    startingPeriod: 'Starting Period',
    companyAddress: 'Company Address',
    companyName: 'Company Name',
    department: 'Department',
    industry: 'Industry',
    position: 'Position',
    salaryIncome: 'Salary Income',
  };
  function createSelect(field: string, enumType: any) {
    return (
      <Form.Item name={field} label={fieldLabels[field]}>
        <Select
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl"
          defaultValue={userKyc[field]}
          options={Object.values(enumType).map((l) => ({ label: enumStringToReadable({ str: l }), value: l }))}
        />
      </Form.Item>
    );
  }
  // @ts-ignore
  return (
    <div className="mx-auto w-full bg-white p-5 xl:w-[960px] 2xl:w-[1200px]">
      <Form onFinish={(variables) => submit(variables)} layout="vertical" className="m-0 p-0" initialValues={userKyc} form={form}>
        <PageHeader
          title="Edit user"
          hasBackBtn
          rightSection={
            <div className="flex flex-row gap-2">
              <Button onClick={() => router.back()}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </div>
          }
        />
        <div className="gap-2 p-4">
          <Row>
            {!userKyc ? (
              <Col span={24}>
                <Empty />
              </Col>
            ) : (
              fields.map((field) => (
                <Col span={12} key={field} className="p-2">
                  {field === 'education' && createSelect(field, Education)}
                  {field === 'maritalStatus' && createSelect(field, MaritalStatus)}
                  {field === 'numberOfChildren' && createSelect(field, NumberOfChildren)}
                  {field === 'startingPeriod' && createSelect(field, StartingPeriod)}
                  {field === 'salaryIncome' && (
                    <Form.Item name={enumStringToReadable({ str: field })} label={fieldLabels[field]}>
                      <InputNumber
                        formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        size="large"
                        defaultValue={userKyc[field]}
                        style={{ width: '100%' }}
                      />
                    </Form.Item>
                  )}
                  {!['education', 'maritalStatus', 'numberOfChildren', 'startingPeriod', 'salaryIncome'].includes(field) && (
                    <Form.Item name={field} label={fieldLabels[field]}>
                      <Input.TextArea defaultValue={userKyc[field]} />
                    </Form.Item>
                  )}
                </Col>
              ))
            )}
          </Row>
        </div>
      </Form>
    </div>
  );
}
