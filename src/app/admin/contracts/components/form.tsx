'use client';
import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, Select } from 'antd';

import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { ContractStatus } from '@/gql/graphql';
import { required } from '@/utils/rules';

const { Option } = Select;

type ContractProps = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  contract: any;
};
export default function ContractForm({ contract }: ContractProps) {
  return (
    <div className="mx-auto w-full xl:w-[960px] 2xl:w-[1200px]">
      <Form layout="vertical" className="m-0 p-0" initialValues={contract}>
        <PageHeader title={contract?.id ? 'Detail of contract' : ''} hasBackBtn />
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex flex-1 flex-col gap-5">
            <Panel>
              <Form.Item className="hidden" name="id">
                <Input type="hidden" value={contract?.id} />
              </Form.Item>
              <Form.Item name="name" label={t`Name`} rules={[required]}>
                <Input />
              </Form.Item>
              <Form.Item name="description" label={t`Description`} rules={[required]}>
                <Input />
              </Form.Item>
              <Form.Item className="flex-1" label="Status" name="status" rules={[{ required: true, message: 'Required' }]}>
                <Select placeholder="Choose status" allowClear>
                  <Option value={ContractStatus.Active}>{t`Active`}</Option>
                  <Option value={ContractStatus.Inactive}>{t`Inactive`}</Option>
                </Select>
              </Form.Item>
              {contract?.id && (
                <div className="my-5 flex text-neutral">
                  <p className="mr-10">Signed at: {new Date(contract.signedAt).toLocaleString()}</p>
                </div>
              )}
              {contract?.id && (
                <div className="mt-10">
                  <p className="text-neutral">
                    Contract file link:
                    <a className="ml-2 text-meta-5" target="_blank" href={contract.document.url}>
                      {contract.document.attachmentFileName}
                    </a>
                  </p>
                  <embed
                    className="h-[500px] w-full"
                    type={contract.document.attachmentContentType}
                    src={contract.document.url}
                  ></embed>
                </div>
              )}
            </Panel>
          </div>
        </div>
      </Form>
    </div>
  );
}
