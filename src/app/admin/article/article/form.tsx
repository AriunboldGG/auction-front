import React from 'react';
import { t } from '@lingui/core/macro';
import { Form, Input, InputNumber, message, Modal, Select } from 'antd';
import dynamic from 'next/dynamic';

import ImageField from '@/components/form/fields/imageField';
import { ArticleArticleStatuses } from '@/gql/graphql';
import { useArticleArticleCreateMutation } from '@/gql/mutation/article/article/create.generated';
import { useArticleArticleUpdateMutation } from '@/gql/mutation/article/article/update.generated';
import { GetArticleQuery } from '@/gql/query/article/article/article.generated';
import { useGetArticleCategoriesQuery } from '@/gql/query/article/category/categories.generated';
import { required } from '@/utils/rules';

type Props = {
  article: Extract<GetArticleQuery['articleArticle'], { __typename?: 'Article' }>;
  close: () => void;
};

const SpCkeditor = dynamic(() => import('@/components/form/SpCkeditor'), { ssr: false });

export default function ArticleForm({ article, close }: Props) {
  const [create, { loading: creating }] = useArticleArticleCreateMutation({ context: { upload: true } });
  const [update, { loading: updating }] = useArticleArticleUpdateMutation({ context: { upload: true } });
  const [form] = Form.useForm();
  const { data, loading } = useGetArticleCategoriesQuery({ fetchPolicy: 'network-only' });
  const isExternal = Form.useWatch((values) => values.isExternal, form);
  const body = Form.useWatch((values) => values.body, form);
  return (
    <Modal
      title={t`Article form`}
      open
      onOk={() => form.submit()}
      onCancel={close}
      okButtonProps={{ loading: creating || updating }}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={article}
        onFinish={(variables) =>
          (article?.id ? update({ variables: { input: variables } }) : create({ variables: { input: variables } })).then(() => {
            message.success('Article successfully saved');
            close();
          })
        }
      >
        {article?.id && (
          <Form.Item name="id" className="hidden">
            <input type="hidden" value={article?.id} />
          </Form.Item>
        )}
        <Form.Item name="title" rules={[required]} label={t`Title`}>
          <Input placeholder={t`Title`} />
        </Form.Item>
        <Form.Item name="status" label={t`Status`}>
          <Select>
            {Object.values(ArticleArticleStatuses).map((key) => (
              <Select.Option value={key.toLowerCase()} key={key}>
                {key}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="categoryId" label={t`Category`}>
          <Select loading={loading}>
            {data?.articleCategories.nodes.map((category) => (
              <Select.Option key={category.id} value={category.id}>
                {category.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <ImageField imageSrc={article?.thumbnail?.url} width={405} height={244} fieldName="thumbnail" />
        <Form.Item name="isExternal" label={t`Is external link?`}>
          <Select>
            <Select.Option value={true}>{t`Yes`}</Select.Option>
            <Select.Option value={false}>{t`No`}</Select.Option>
          </Select>
        </Form.Item>
        {isExternal && (
          <>
            <Form.Item name="link" label={t`Link`} rules={[required]}>
              <Input placeholder="https://example.com" />
            </Form.Item>
            <Form.Item name="source" label={t`Source`}>
              <Input placeholder="medium.com" />
            </Form.Item>
          </>
        )}
        <div className="mb-5">
          <SpCkeditor initialData={body} onChange={(val) => form.setFieldValue('body', val)} />
        </div>
        <Form.Item name="position" label={t`Position`}>
          <InputNumber placeholder={t`Position`} min={1} className="w-full" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
