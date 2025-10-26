import React, { useEffect, useState } from 'react';
import { InboxOutlined, MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Button, Divider, Form, Input, InputNumber, message, Select, Upload, type UploadFile, type UploadProps } from 'antd';
import dynamic from 'next/dynamic';

import { getGuideAudienceOptions, getGuideCategoryOptions } from '@/app/[locale]/backoffice/guide/enum_helper';
import ImageField from '@/components/form/fields/imageField';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Guide } from '@/gql/graphql';
import { useCreateGuideMutation } from '@/gql/mutation/guide/guideCreate.generated';
import { useUpdateGuideMutation } from '@/gql/mutation/guide/guideUpdate.generated';
import { required } from '@/utils/rules';

const SpCkeditor = dynamic(() => import('@/components/form/SpCkeditor'), { ssr: false });

type GuideProps = {
  guide?: Guide;
};

export default function GuideForm({ guide }: GuideProps) {
  const guideCategoryOptions = getGuideCategoryOptions();
  const guideAudienceOptions = getGuideAudienceOptions();
  const [category, setCategory] = useState('');
  const [faqs, setFaqs] = useState([{ question: '', answer: '', display_order: 1 }]);

  const isUpdate = !!guide?.id;
  const [form] = Form.useForm();
  const router = useRouter();

  const [fileList, setFileList] = useState<UploadFile[]>(
    guide?.file?.attachmentId
      ? [
          {
            uid: guide.file.attachmentId,
            url: guide.file.url,
            status: 'done',
            name: guide.file.attachmentFileName!,
            // @ts-ignore
            signedId: guide.file.signedId,
          },
        ]
      : [],
  );

  const handleFileChange: UploadProps['onChange'] = (info) => {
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

  const addFaq = () => {
    setFaqs([...faqs, { question: '', answer: '', display_order: faqs.length + 1 }]);
  };

  const removeFaq = (index: number) => {
    const newFaqs = faqs.filter((_, i) => i !== index);
    setFaqs(newFaqs);
  };

  const handleFaqChange = (index: number, field: string, value: string | number) => {
    const newFaqs = [...faqs];
    newFaqs[index] = { ...newFaqs[index], [field]: value };
    setFaqs(newFaqs);
  };

  const [inputYoutubeEmbedLink, setInputYoutubeEmbedLink] = useState('');
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const handleInputChange = (e: any) => {
    setInputYoutubeEmbedLink(e.target.value);
  };

  useEffect(() => {
    if (guide) {
      form.setFieldsValue(guide);
      if (guide.category) {
        setCategory(guide.category);
      }
      if (guide.preferences?.faq) {
        setFaqs(guide.preferences.faq);
      }
    }
  }, [guide]);

  const [create, { loading: creating }] = useCreateGuideMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useUpdateGuideMutation({ context: { upload: true } });

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const submit = (variables: any) => {
    let input = {
      category: variables.category,
      audienceKind: variables.audienceKind,
      title: variables.title,
      preferences: variables.preferences,
      youtubeEmbedLink: variables.preferences?.youtube_link,
      htmlContent: variables.preferences?.html_content,
      faq: variables.preferences?.faq,
    };

    if (isUpdate) {
      if (category === 'file') {
        if (variables.file?.id) {
          delete variables.file;
        } else {
          // @ts-ignore
          input = { ...input, file: variables.file.originFileObj };
        }
      }
      // @ts-ignore
      input = { ...input, filePreview: variables.filePreview };
      update({
        variables: {
          input: { id: guide?.id, ...input },
        },
      }).then(() => {
        router.push('/backoffice/guide');
        message.success('Guide successfully updated', 3);
      });
    } else {
      if (!input.preferences) {
        input = { ...input, preferences: {} };
      }
      if (variables.file && variables.file.originFileObj) {
        // @ts-ignore
        input = { ...input, file: variables.file.originFileObj };
      }
      // @ts-ignore
      input = { ...input, filePreview: variables.filePreview };
      create({
        variables: {
          input: input,
        },
      }).then(() => {
        router.push('/backoffice/guide');
        message.success('Guide successfully created', 3);
      });
    }
  };

  return (
    <Form onFinish={(variables) => submit(variables)} form={form} initialValues={guide} layout="vertical" className="m-0 p-0">
      <PageHeader
        title={isUpdate ? t`Edit guide` : t`Add guide`}
        hasBackBtn
        rightSection={
          <div className="flex flex-row gap-2">
            <Button onClick={() => router.back()}>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={creating || updating}>
              {isUpdate ? t`Update` : t`Create`}
            </Button>
          </div>
        }
      />

      <Form.Item className="hidden" name="id">
        <Input type="hidden" value={guide?.id} />
      </Form.Item>

      <Form.Item name="title" label={t`Title`} rules={[required]}>
        <Input />
      </Form.Item>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item name="audienceKind" rules={[required]} className="mb-3">
          <Select
            size="large"
            placeholder={t`Choose guide audience`}
            className="mb-2.5 rounded-lg text-black-2"
            options={guideAudienceOptions}
          />
        </Form.Item>

        <Form.Item name="category" rules={[required]} className="mb-3">
          <Select
            size="large"
            placeholder={t`Choose guide category`}
            className="mb-2.5 rounded-lg text-black-2"
            options={guideCategoryOptions}
            onChange={(value) => setCategory(value)}
          />
        </Form.Item>
      </div>

      {category === 'video' && (
        <>
          <Form.Item name={['preferences', 'youtube_embed_link']} rules={[required]} label={t`Youtube embed link`}>
            <Input
              value={inputYoutubeEmbedLink || guide?.preferences?.youtube_embed_link}
              onChange={handleInputChange}
              placeholder="https://www.youtube.com/embed/D-2Z-8JrSjc?si=kZufNOKMJWcImt2k"
              className="w-full"
            />
          </Form.Item>

          <div className="h-40 w-90">
            <div className="relative w-full pt-[56.25%]">
              <iframe
                className="absolute left-0 top-0 h-full w-full rounded-xl border-0"
                src={inputYoutubeEmbedLink || guide?.preferences?.youtube_embed_link}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </>
      )}

      {category === 'article' && (
        <Form.Item name={['preferences', 'html_content']} rules={[required]} label={t`Article content`}>
          <SpCkeditor
            initialData={guide?.preferences.html_content}
            onChange={(val) => form.setFieldValue('preferences.html_content', val)}
          />
        </Form.Item>
      )}

      {category === 'faq' && (
        <>
          {faqs.map((faq, index) => (
            <div key={index}>
              <Button
                className="mb-2"
                danger
                type="dashed"
                icon={<MinusCircleOutlined />}
                onClick={() => removeFaq(index)}
              >{t`Remove`}</Button>
              <Form.Item name={['preferences', 'faq', index, 'display_order']} label={t`Display order`}>
                <InputNumber
                  value={faq.display_order}
                  onChange={(value) => handleFaqChange(index, 'display_order', value as number)}
                  min={1}
                />
              </Form.Item>
              <Form.Item name={['preferences', 'faq', index, 'question']} rules={[required]} label={t`Question ${index + 1}`}>
                <Input value={faq.question} onChange={(e) => handleFaqChange(index, 'question', e.target.value)} />
              </Form.Item>
              <Form.Item name={['preferences', 'faq', index, 'answer']} rules={[required]} label={t`Answer ${index + 1}`}>
                <Input.TextArea value={faq.answer} onChange={(e) => handleFaqChange(index, 'answer', e.target.value)} />
              </Form.Item>
            </div>
          ))}
          <Button type="dashed" icon={<PlusOutlined />} onClick={addFaq}>{t`Add FAQ`}</Button>
        </>
      )}

      {category === 'file' && (
        <>
          <ImageField
            labelName={t`File preview image`}
            imageSrc={guide?.filePreview?.url}
            width={200}
            height={200}
            fieldName="filePreview"
            isRequired={true}
          />
          <Form.Item
            label={t`PDF File`}
            name="file"
            rules={[{ required: true, message: t`Required` }]}
            getValueFromEvent={(e) => e.fileList[0]}
          >
            <Upload.Dragger
              customRequest={({ onSuccess }) =>
                setTimeout(() => {
                  // @ts-ignore
                  onSuccess('ok', null);
                }, 0)
              }
              showUploadList={{ showRemoveIcon: true }}
              onChange={handleFileChange}
              fileList={fileList}
              accept=".pdf"
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">{t`Click or drag file to this area to upload`}</p>
              <p className="ant-upload-hint">{t`Guide file should be in PDF format`}</p>
            </Upload.Dragger>
          </Form.Item>
          <Divider />
          {guide?.id && (
            <div className="mt-10">
              <p className="text-neutral">
                {t`Previously uploaded file`}:
                <a className="ml-2 text-meta-5" target="_blank" href={guide.file?.url}>
                  {guide.file?.attachmentFileName}
                </a>
              </p>
              <embed className="h-[500px] w-full" type={guide.file?.attachmentContentType} src={guide.file?.url}></embed>
            </div>
          )}
        </>
      )}
    </Form>
  );
}
