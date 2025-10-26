import React, { useState } from 'react';
import { FileImageOutlined, InboxOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Button, Form, GetProp, Image, Input, message, Upload, type UploadFile, type UploadProps } from 'antd';

import { MerchantAndStoreSharedFields } from '@/components/form/fields';
import { CategoryField } from '@/components/form/fields/categorySelect';
import ImageField from '@/components/form/fields/imageField';
import { TagField } from '@/components/form/fields/tagSelect';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { useMerchantCreateMutation } from '@/gql/mutation/merchant/merchantCreate.generated';
import { useMerchantUpdateMutation } from '@/gql/mutation/merchant/merchantUpdate.generated';
import { GetMerchantByIdQuery } from '@/gql/query/merchant/merchantById.generated';

type MerchantFormProps = {
  merchant?: Extract<GetMerchantByIdQuery['merchant'], { __typename?: 'Merchant' }>;
};

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export default function MerchantForm({ merchant }: MerchantFormProps) {
  const router = useRouter();
  const [create, { loading: creating }] = useMerchantCreateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useMerchantUpdateMutation({ context: { upload: true } });
  const [contract, setContract] = useState<File>();
  const isUpdate = !!merchant?.id;
  const [form] = Form.useForm();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const [fileList, setFileList] = useState<UploadFile[]>(
    // @ts-ignore
    merchant?.sliderImages?.length > 0
      ? merchant?.sliderImages?.map((image) => ({
          uid: image.id,
          url: image.url,
          thumbUrl: image.url,
          status: 'done',
          name: image.attachmentFileName,
          signedId: image.signedId,
        }))
      : [],
  );

  return (
    <div className="mx-auto w-full">
      <Form
        onFinish={(variables) => {
          const newImages = fileList.filter((file: any) => 'originFileObj' in file).map((file: any) => file.originFileObj);
          if (newImages.length > 0) {
            Object.assign(variables, { sliderImages: newImages });
          }
          if (isUpdate) {
            const previous_uploaded_images = fileList.filter((file: any) => 'signedId' in file).map((file: any) => file.signedId);
            if (previous_uploaded_images) {
              Object.assign(variables, { sliderImageSignedIds: previous_uploaded_images });
            }

            update({
              variables: { input: { contract: contract, ...variables } },
            }).then(() => {
              router.push('/backoffice/merchants');
              message.success('Merchant successfully updated', 3);
            });
          } else {
            create({ variables: { input: { contract: contract, ...variables } } }).then(() => {
              router.push('/backoffice/merchants');
              message.success('Merchant successfully submited', 3);
            });
          }
        }}
        layout="vertical"
        className="m-0 p-0"
        initialValues={merchant}
        form={form}
      >
        <PageHeader
          title={merchant?.id ? t`Edit merchant` : t`Add merchant`}
          hasBackBtn
          rightSection={
            <div className="flex flex-row gap-2">
              <Button danger onClick={() => router.back()}>{t`Cancel`}</Button>
              <Button type="primary" htmlType="submit" loading={creating || updating}>
                {t`Save`}
              </Button>
            </div>
          }
        />
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex flex-1 flex-col gap-5">
            <Panel>
              {isUpdate && (
                <Form.Item name="id" className="hidden">
                  <Input type="hidden" value={merchant?.id} />
                </Form.Item>
              )}
              <MerchantAndStoreSharedFields disabled={true} formObject={merchant} />
              <Form.Item name="tagIds" label={t`Tags`}>
                <TagField />
              </Form.Item>
              <Form.Item label="Brand name" name="brandName">
                <Input placeholder="Brand name" />
              </Form.Item>
            </Panel>
          </div>
          <div className="flex flex-1 flex-col gap-5">
            <Panel title={t`images`} hasHeader>
              <div className="flex flex-wrap gap-5">
                <div className="flex w-full gap-5 md:w-1/2 lg:w-2/3">
                  <div className="flex-1">
                    {/* Cover image */}
                    <ImageField
                      imageSrc={merchant?.image?.url}
                      width={200}
                      height={154}
                      fieldName="image"
                      labelName={t`Cover image (1:1) less than 1MB`}
                    />
                  </div>
                  {/* Logo and Icon */}
                  <div className="flex-1">
                    <ImageField
                      imageSrc={merchant?.logo?.url}
                      width={72}
                      height={72}
                      fieldName="logo"
                      labelName={t`Logo with background (1:1) less than 500KB`}
                      bgColor="bg-[#6D6D6D]"
                    />
                  </div>
                  <div className="flex-1">
                    <ImageField
                      imageSrc={merchant?.icon?.url}
                      width={72}
                      height={72}
                      fieldName="icon"
                      labelName={t`Logo transparent (1:1) less than 500KB`}
                    />
                  </div>
                </div>
              </div>

              <Form.Item label={t`Slider images`}>
                <Upload.Dragger
                  customRequest={({ onSuccess }) =>
                    setTimeout(() => {
                      // @ts-ignore
                      onSuccess('ok', null);
                    }, 0)
                  }
                  showUploadList={{ showRemoveIcon: true }}
                  multiple={true}
                  onChange={({ file, fileList: file_list }) => {
                    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
                    if (!isJpgOrPng) return message.error(t`You can only upload JPG/PNG file!`);
                    const isLt1MB = file.size! / 1024 / 1024 < 1;
                    if (!isLt1MB) return message.error(t`Image must smaller than 1MB!`);

                    let newFileList = [...file_list];
                    newFileList.map((fileOfList) => {
                      if (fileOfList.response) {
                        fileOfList.url = fileOfList.response.url;
                      }
                      return fileOfList;
                    });
                    setFileList(newFileList);
                  }}
                  onPreview={handlePreview}
                  fileList={fileList}
                  listType="picture-card"
                  accept=".png,.jpg,.jpeg"
                  prefixCls="mb-4"
                >
                  <FileImageOutlined size={40} />
                  <p className="ant-upload-text">Click or drag files to this area to upload slider images</p>
                </Upload.Dragger>
              </Form.Item>
              {previewImage && (
                <Image
                  alt="preview image"
                  wrapperStyle={{ display: 'none' }}
                  preview={{
                    visible: previewOpen,
                    onVisibleChange: (visible) => setPreviewOpen(visible),
                    afterOpenChange: (visible) => !visible && setPreviewImage(''),
                  }}
                  src={previewImage}
                />
              )}
            </Panel>
            <Panel title={t`Contract`} hasHeader>
              {/*<input type="file" accept="application/pdf" onChange={(e) => setContract(e.target?.files?.[0])} />*/}
              <Upload.Dragger
                name="file"
                accept=".pdf"
                multiple={false}
                onChange={(info) => {
                  const { status } = info.file;
                  if (status !== 'uploading') {
                    // console.log(info.file, info.fileList);
                  }
                  if (status === 'done') {
                    message.success(`${info.file.name} file uploaded successfully.`);
                  } else if (status === 'error') {
                    message.error(`${info.file.name} file upload failed.`);
                  }
                  setContract(info.file.originFileObj);
                }}
              >
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                  <p className="ant-upload-text">Click or drag file to this area to upload</p>
                </p>
              </Upload.Dragger>
            </Panel>
            <Panel title={t`Main category`} hasHeader>
              <Form.Item
                name="categoryId"
                rules={[
                  {
                    required: true,
                    message: t`Please select at least one category.`,
                  },
                ]}
              >
                <CategoryField
                  defaultSelectedKeys={merchant?.categoryId ? [merchant?.categoryId] : []}
                  onSelect={(e) => form.setFieldValue('categoryId', e[0])}
                />
              </Form.Item>
            </Panel>
            <Panel title={t`Related categories`} hasHeader>
              <Form.Item name="relatedCategoryIds">
                <CategoryField
                  defaultCheckedKeys={merchant?.relatedCategories?.map((category) => category.id)}
                  checkable={true}
                  onCheck={(e) => form.setFieldValue('relatedCategoryIds', e)}
                />
              </Form.Item>
            </Panel>

            {/*<Panel title="Optional info" hasHeader>*/}
            {/*  /!*<Form.Item name="tagIds" label={t`Tags`}>*!/*/}
            {/*  /!*  <TagField />*!/*/}
            {/*  /!*</Form.Item>*!/*/}
            {/*  /!*<Form.Item label="Brand name" name="brandName">*!/*/}
            {/*  /!*  <Input placeholder="Brand name" />*!/*/}
            {/*  /!*</Form.Item>*!/*/}
            {/*  <Form.Item label="Signature name" name="signatureName">*/}
            {/*    <Input placeholder="Signature name" />*/}
            {/*  </Form.Item>*/}
            {/*  <Form.Item label="Signature position" name="signaturePosition">*/}
            {/*    <Input placeholder="Signature position" />*/}
            {/*  </Form.Item>*/}
            {/*  <Form.Item label="Signature phone" name="signaturePhone">*/}
            {/*    <Input placeholder="Signature phone" />*/}
            {/*  </Form.Item>*/}
            {/*  <Form.Item label="Signature email" name="signatureEmail" rules={[email]}>*/}
            {/*    <Input placeholder="Signature email" />*/}
            {/*  </Form.Item>*/}
            {/*  <Form.Item label="Signature address" name="signatureAddress">*/}
            {/*    <Input.TextArea rows={5} placeholder="Signature address" />*/}
            {/*  </Form.Item>*/}
            {/*</Panel>*/}
          </div>
        </div>
        {/*<div className="mt-5 flex flex-row justify-end gap-2">*/}
        {/*  <Button onClick={() => router.back()}> {t`Cancel`}</Button>*/}
        {/*  <Button type="primary" htmlType="submit" loading={creating || updating}>*/}
        {/*    {t`Submit`}*/}
        {/*  </Button>*/}
        {/*</div>*/}
      </Form>
    </div>
  );
}
