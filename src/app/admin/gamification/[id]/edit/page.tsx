'use client';
import { FaPlus, FaTrash } from 'react-icons/fa6';
import { i18n } from '@lingui/core';
import { t } from '@lingui/core/macro';
import { Button, Card, Form, Input, message, notification, Select, Skeleton, Space, Spin, Switch } from 'antd';

import { DayjsDatePicker } from '@/components/form/fields';
import { useParams, useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { GamificationGoalPolicy } from '@/gql/graphql';
import { useGamificationDestroyMutation } from '@/gql/mutation/gamification/gamificationDestroy.generated';
import { useGamificationUpdateMutation } from '@/gql/mutation/gamification/gamificationUpdate.generated';
import { useGetGamificationQuery } from '@/gql/query/gamification/gamification.generated';
import { useGetLoyaltyCategoriesQuery } from '@/gql/query/loyaltyCategory/loyaltyCategories.generated';
import { formatGidToInt } from '@/utils/helper';
import { required } from '@/utils/rules';

import actionForms from './Actions';
import goalForms from './Goals';

export default function GamificationEdit() {
  const { id } = useParams<{ id: string }>();
  const { data, refetch, loading } = useGetGamificationQuery({ variables: { id: id as string } });
  const [destroy, { loading: deleting }] = useGamificationDestroyMutation();
  const [update, { loading: updating }] = useGamificationUpdateMutation();
  const { data: loyaltyData, loading: loyaltyFetching } = useGetLoyaltyCategoriesQuery();
  const [form] = Form.useForm();
  const router = useRouter();

  return (
    <>
      <PageHeader
        title={t`Edit ${t`gamification`}`}
        hasBackBtn
        rightSection={
          <div className="flex flex-row gap-2">
            <Button type="default" loading={loading} onClick={() => refetch({ id: id })}>
              {t`Reload`}
            </Button>
            <Button
              type="primary"
              loading={deleting}
              onClick={() => {
                destroy({ variables: { id: id } }).then(() => {
                  message.success(t`Gamification deleted`);
                  router.push('/backoffice/gamification');
                });
              }}
            >
              {t`Delete`}
            </Button>
          </div>
        }
      />
      {data?.gamification?.__typename === 'Gamification' ? (
        <Form
          // key={`${gamification?.goals?.length}-${gamification?.actions?.length}}`}
          form={form}
          key={data.gamification?.id}
          layout="vertical"
          initialValues={data.gamification}
          onFinish={(values) => {
            update({ variables: { input: { id, ...values } } }).then(() => {
              notification.success({ message: t`Gamification updated` });
              refetch({ id: id });
            });
          }}
        >
          <div className="flex flex-row gap-3">
            <div className="flex shrink-0 basis-3/5 flex-col gap-5">
              <Card
                title={t`Edit`}
                extra={
                  updating ? (
                    <Spin />
                  ) : (
                    <Switch
                      checked={data?.gamification?.active}
                      onChange={(active) => update({ variables: { input: { id: id as string, active } } })}
                    />
                  )
                }
              >
                <Form.Item name="name" label={t`Name`} rules={[{ required: true, message: t`required` }]}>
                  <Input placeholder={t`Gamification name`} />
                </Form.Item>
                <div className="columns-2">
                  <Form.Item label={t`Goal policy`} name="goalPolicy" rules={[{ required: true, message: t`required` }]}>
                    <Select placeholder={t`Select goal policy`}>
                      {Object.keys(GamificationGoalPolicy).map((key) => (
                        <Select.Option key={key} value={key.toLowerCase()}>
                          {key}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <Form.Item name="visible" required={false} label={t`Visible on users`}>
                    <Select placeholder={t`Show or hide gamification`}>
                      <Select.Option value={true}>{t`Visible`}</Select.Option>
                      <Select.Option value={false}>{t`Hide`}</Select.Option>
                    </Select>
                  </Form.Item>
                </div>
                <Form.Item name="loyaltyCategoryIds" rules={[required]} label={t`Select user loyalty`}>
                  <Select loading={loyaltyFetching} placeholder={t`Select user loyalty`} mode="multiple">
                    {loyaltyData?.loyaltyCategories?.nodes.map((cat) => (
                      <Select.Option key={cat.id} value={formatGidToInt(cat.id).toString()}>
                        {cat.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
                <div className="columns-2">
                  <Form.Item
                    name="startsAt"
                    className="w-full"
                    label={t`Start at`}
                    rules={[{ required: true, message: t`required` }]}
                  >
                    <DayjsDatePicker showTime className="w-full" />
                  </Form.Item>
                  <Form.Item name="expiresAt" className="w-full" label={t`Expires at`}>
                    <DayjsDatePicker showTime className="w-full" />
                  </Form.Item>
                </div>
                <Form.Item label={t`Description`} name="description">
                  <Input.TextArea placeholder={t`Description`} rows={5} />
                </Form.Item>
              </Card>
              {/* GOALS FORM ITEMS HERE */}
              <h3>{t`Goals`}</h3>
              <Form.List name="goals">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map((f2, idx) => (
                      <Form.Item
                        key={f2.key}
                        noStyle
                        shouldUpdate={(prev, cur) => prev.goals[idx]._destroy !== cur.goals[idx]._destroy}
                      >
                        {({ getFieldValue, setFieldValue }) => {
                          const isDeleted = getFieldValue(['goals', f2.name, '_destroy']);
                          if (isDeleted) return null;
                          const type = getFieldValue(['goals', f2.name, 'type']);
                          const goal = goalForms[type];
                          if (!goal) return <div>{t`no implemented`}</div>;
                          const goalName = i18n._(goal.name);
                          return (
                            <Card
                              title={`${goalName}`}
                              size="small"
                              extra={
                                <Button
                                  icon={<FaTrash />}
                                  size="small"
                                  danger
                                  onClick={() => {
                                    const goalId = getFieldValue(['goals', f2.name, 'id']);
                                    if (goalId) return setFieldValue(['goals', f2.name, '_destroy'], true);
                                    remove(idx);
                                  }}
                                />
                              }
                            >
                              <Form.Item noStyle name={['goals', f2.name, '_destroy']}>
                                <input type="hidden" />
                              </Form.Item>
                              <goal.component field={f2} />
                            </Card>
                          );
                        }}
                      </Form.Item>
                    ))}
                    <Space wrap>
                      {Object.entries(goalForms).map(([type, action]) => (
                        <Button type="primary" size="small" key={type} onClick={() => add({ type })} icon={<FaPlus />}>
                          {t`Add ${i18n._(action!.name)}`}
                        </Button>
                      ))}
                    </Space>
                  </>
                )}
              </Form.List>
              {/* ACTIONS FORMS ITEMS HERE */}
              <h3>{t`Actions`}</h3>
              <Form.List name="actions">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map((f2, idx) => (
                      <Form.Item
                        key={f2.key}
                        noStyle
                        shouldUpdate={(prev, cur) => prev.actions[idx]._destroy !== cur.actions[idx]._destroy}
                      >
                        {({ getFieldValue, setFieldValue }) => {
                          const isDeleted = getFieldValue(['actions', f2.name, '_destroy']);
                          if (isDeleted) return null;
                          const type = getFieldValue(['actions', f2.name, 'type']);
                          const action = actionForms[type];
                          if (!action) return <div>{t`no implemented`}</div>;
                          const actionName = i18n._(action.name);
                          return (
                            <Card
                              title={`${actionName}`}
                              size="small"
                              extra={
                                <Button
                                  icon={<FaTrash />}
                                  size="small"
                                  danger
                                  onClick={() => {
                                    const goalId = getFieldValue(['actions', f2.name, 'id']);
                                    if (goalId) return setFieldValue(['actions', f2.name, '_destroy'], true);
                                    remove(idx);
                                  }}
                                />
                              }
                            >
                              <Form.Item noStyle name={['actions', f2.name, '_destroy']}>
                                <input type="hidden" />
                              </Form.Item>
                              <action.component field={f2} />
                            </Card>
                          );
                        }}
                      </Form.Item>
                    ))}
                    <Space wrap>
                      {Object.entries(actionForms).map(([type, action]) => (
                        <Button type="primary" size="small" key={type} onClick={() => add({ type })} icon={<FaPlus />}>
                          {t`Add ${i18n._(action!.name)}`}
                        </Button>
                      ))}
                    </Space>
                  </>
                )}
              </Form.List>
            </div>
            <div className="basis-2/5 overflow-hidden">
              {/*<DescriptionSentence />*/}
              <Button loading={updating} type="primary" htmlType="submit" block>
                {t`Save`}
              </Button>
            </div>
          </div>
        </Form>
      ) : (
        <Skeleton />
      )}
    </>
  );
}
