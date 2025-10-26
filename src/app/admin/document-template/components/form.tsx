import React, { useState } from 'react';
import { InboxOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import type { UploadFile, UploadProps } from 'antd';
import { Button, Form, Input, message, Select, Upload } from 'antd';

import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { DocumentTemplateClassifications, DocumentTemplateStatuses } from '@/gql/graphql';
import { useCreateDocumentTemplateMutation } from '@/gql/mutation/documentTemplate/documentationCreate.generated';
import { useUpdateDocumentTemplateMutation } from '@/gql/mutation/documentTemplate/documentationUpdate.generated';
import { required } from '@/utils/rules';

const { Option } = Select;
const { Dragger } = Upload;

type DocumentTemplateProps = {
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  documentTemplate: any;
};
export default function DocumentTemplateForm({ documentTemplate }: DocumentTemplateProps) {
  const router = useRouter();
  const [create, { loading: creating }] = useCreateDocumentTemplateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useUpdateDocumentTemplateMutation({ context: { upload: true } });
  const isUpdate = !!documentTemplate?.id;

  const [fileList, setFileList] = useState<UploadFile[]>(
    documentTemplate?.template?.id
      ? [
          {
            uid: documentTemplate.template.id,
            url: documentTemplate.template.url,
            status: 'done',
            name: documentTemplate.template.attachmentFileName,
          },
        ]
      : [],
  );

  const handleChange: UploadProps['onChange'] = (info) => {
    let newFileList = [...info.fileList];
    newFileList = newFileList.slice(-1);

    newFileList = newFileList.map((file) => {
      if (file.response) {
        file.url = file.response.url;
      }
      return file;
    });

    setFileList(newFileList);
  };

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const submit = (variables: any) => {
    if (isUpdate) {
      if (variables.template.id) {
        delete variables.template;
      } else {
        variables = { ...variables, template: variables.template.originFileObj };
      }
      update({ variables }).then(() => {
        router.push('/backoffice/document-template');
        message.success('Document template successfully updated', 3);
      });
    } else {
      delete variables.id;
      variables = { ...variables, template: variables.template.originFileObj };
      create({ variables }).then(() => {
        router.push('/backoffice/document-template');
        message.success('Document template successfully created', 3);
      });
    }
  };

  return (
    <div className="mx-auto w-full xl:w-[960px] 2xl:w-[1200px]">
      <Form onFinish={(variables) => submit(variables)} layout="vertical" className="m-0 p-0" initialValues={documentTemplate}>
        <PageHeader
          title={documentTemplate?.id ? 'Edit document template' : 'Add document template'}
          hasBackBtn
          rightSection={
            <div className="flex flex-row gap-2">
              <Button onClick={() => router.back()}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={creating || updating}>
                {isUpdate ? 'Update' : 'Create'}
              </Button>
            </div>
          }
        />
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex flex-1 flex-col gap-5">
            <Panel>
              <Form.Item className="hidden" name="id">
                <Input type="hidden" value={documentTemplate?.id} />
              </Form.Item>
              <Form.Item name="name" label={t`Name`} rules={[required]}>
                <Input />
              </Form.Item>
              <Form.Item name="description" label={t`Description`} rules={[required]}>
                <Input />
              </Form.Item>
              <Form.Item className="flex-1" label="Status" name="status" rules={[{ required: true, message: 'Required' }]}>
                <Select placeholder="Choose status" allowClear>
                  <Option value={DocumentTemplateStatuses.Active}>{t`Active`}</Option>
                  <Option value={DocumentTemplateStatuses.Inactive}>{t`Inactive`}</Option>
                </Select>
              </Form.Item>
              <Form.Item
                className="flex-1"
                label="Classification"
                name="classification"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Select placeholder="Choose type" allowClear>
                  <Option value={DocumentTemplateClassifications.UserContract}>{t`User contract`}</Option>
                  <Option value={DocumentTemplateClassifications.MerchantContract}>{t`Merchant contract`}</Option>
                </Select>
              </Form.Item>
              {documentTemplate?.id && (
                <div className="my-5 flex text-neutral">
                  <p className="mr-10">Created at: {new Date(documentTemplate.createdAt).toLocaleString()}</p>
                  <p>Updated at: {new Date(documentTemplate.updatedAt).toLocaleString()}</p>
                </div>
              )}
              <Form.Item
                label={t`Template`}
                name="template"
                rules={[{ required: true, message: 'Required' }]}
                getValueFromEvent={(e) => e.fileList[0]}
                // valuePropName="fileList"
              >
                <Dragger
                  customRequest={({ onSuccess }) =>
                    setTimeout(() => {
                      // @ts-ignore
                      onSuccess('ok', null);
                    }, 0)
                  }
                  showUploadList={{ showRemoveIcon: true }}
                  onChange={handleChange}
                  fileList={fileList}
                  accept=".pdf"
                >
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                  </p>
                  <p className="ant-upload-text">Click or drag contract file to this area to upload</p>
                  <p className="ant-upload-hint">
                    User contract or merchant contract file should be in PDF format, and it's directly used in contract
                  </p>
                </Dragger>
              </Form.Item>
              {documentTemplate?.id && (
                <div className="mt-10">
                  <p className="text-neutral">
                    Previously uploaded document:
                    <a className="ml-2 text-meta-5" target="_blank" href={documentTemplate.template.url}>
                      {documentTemplate.template.attachmentFileName}
                    </a>
                  </p>
                  <embed
                    className="h-[500px] w-full"
                    type={documentTemplate.template.attachmentContentType}
                    src={documentTemplate.template.url}
                  ></embed>
                </div>
              )}
            </Panel>
          </div>
        </div>
        <div className="mt-5 flex flex-row justify-end gap-2">
          <Button onClick={() => router.back()}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={creating || updating}>
            {isUpdate ? 'Update' : 'Create'}
          </Button>
        </div>
      </Form>
    </div>
  );
}
