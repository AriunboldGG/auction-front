import React from 'react';
import { t } from '@lingui/core/macro';
import { Button, Checkbox, Form, Input, message, Select } from 'antd';

import {
  getFeedbackCategoryOptions,
  getFeedbackCategoryStatuses,
  getFeedbackSystemOptions,
} from '@/app/[locale]/backoffice/feedback/enum_helper';
import { useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { Feedback } from '@/gql/graphql';
import { useDestroyFeedbackMutation } from '@/gql/mutation/feedback/feedbackDestroy.generated';
import { useRespondFeedbackMutation } from '@/gql/mutation/feedback/feedbackRespond.generated';
import { required } from '@/utils/rules';

type FeedbackProps = {
  feedback: Feedback;
};

export default function FeedbackForm({ feedback }: FeedbackProps) {
  const feedbackCategoryOptions = getFeedbackCategoryOptions();
  const feedbackCategoryStatuses = getFeedbackCategoryStatuses();
  const feedbackSystemOptions = getFeedbackSystemOptions();

  const [form] = Form.useForm();
  const router = useRouter();

  const [destroy, { loading: deleting }] = useDestroyFeedbackMutation();
  const [respond, { loading: updating }] = useRespondFeedbackMutation();

  const deleteFeedback = () => {
    destroy({
      variables: {
        id: feedback?.id,
      },
    }).then(() => {
      router.push('/backoffice/feedback');
      message.success(t`Feedback successfully deleted`, 3);
    });
  };

  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const submit = (variables: any) => {
    const input = {
      status: variables.status,
      preferences: variables.preferences,
      description: variables.preferences?.description,
      response: variables.preferences?.response,
    };

    respond({
      variables: {
        input: {
          id: feedback?.id,
          ...input,
        },
      },
    }).then(() => {
      router.push('/backoffice/feedback');
      message.success('Feedback successfully updated', 3);
    });
  };

  return (
    <Form onFinish={(variables) => submit(variables)} form={form} initialValues={feedback} layout="vertical" className="m-0 p-0">
      <PageHeader
        title={t`Respond to feedback`}
        hasBackBtn
        rightSection={
          <div className="flex flex-row gap-2">
            <Button onClick={() => router.back()}>Cancel</Button>
            <Button onClick={() => deleteFeedback()} type="primary" loading={deleting}>
              {t`Delete`}
            </Button>
          </div>
        }
      />

      <Form.Item className="hidden" name="id">
        <Input type="hidden" value={feedback?.id} />
      </Form.Item>

      <Form.Item name="number" label={t`Number`}>
        <Input disabled />
      </Form.Item>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item name="category" className="mb-3" label={t`Feedback category`}>
          <Select
            disabled
            size="large"
            placeholder={t`Choose feedback category`}
            className="mb-2.5 rounded-lg text-black-2"
            options={feedbackCategoryOptions}
          />
        </Form.Item>
        <Form.Item name="systemType" className="mb-3" label={t`Feedback system`}>
          <Select
            disabled
            size="large"
            placeholder={t`Choose feedback system type`}
            className="mb-2.5 rounded-lg text-black-2"
            options={feedbackSystemOptions}
          />
        </Form.Item>
      </div>

      <Form.Item name={['preferences', 'description']} label={t`Feedback description`}>
        <Input.TextArea disabled value={feedback?.preferences?.description} className="w-full" />
      </Form.Item>

      <Form.Item name="followUpConsent" label={t`Follow up consent?`}>
        <Checkbox checked={feedback?.followUpConsent} disabled />
      </Form.Item>

      <Form.Item name="status" label={t`Status`}>
        <Select
          size="large"
          placeholder={t`Change status`}
          className="mb-2.5 rounded-lg text-black-2"
          options={feedbackCategoryStatuses}
        />
      </Form.Item>

      <Form.Item name={['preferences', 'response']} rules={[required]} label={t`Feedback response`}>
        <Input.TextArea value={feedback?.preferences?.response} className="w-full" />
      </Form.Item>

      <Button type="primary" htmlType="submit" loading={updating}>
        {t`Respond`}
      </Button>
    </Form>
  );
}
