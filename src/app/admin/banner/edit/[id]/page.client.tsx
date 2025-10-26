'use client';
import React, { useEffect } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Card, Form, Input, InputNumber, notification, Skeleton, Spin, Switch } from 'antd';
import { useParams } from 'next/navigation';

import BannerImages, { ImageType } from '@/app/[locale]/backoffice/banner/edit/[id]/bannerImages';
import { DayjsDatePicker } from '@/components/form/fields';
import PageHeader from '@/components/template/common/PageHeader';
import { useBannerUpdateMutation } from '@/gql/mutation/banner/bannerUpdate.generated';
import { useBannerQuery } from '@/gql/query/banner/banner.generated';
import { required } from '@/utils/rules';

export default function Banner() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, refetch } = useBannerQuery({ variables: { id: id as string } });
  const banner = data?.banner?.__typename === 'Banner' ? data.banner : null;

  const [update, { loading: updating }] = useBannerUpdateMutation();
  const [form] = Form.useForm();
  const [imagesData, setImagesData] = React.useState<ImageType[]>([]);
  const [showThumbnail, setShowThumbnail] = React.useState<boolean>(banner?.showThumbnail || false);
  const [showArrow, setShowArrow] = React.useState<boolean>(banner?.showArrow || false);
  const [showIndicators, setShowIndicators] = React.useState<boolean>(banner?.showIndicators || false);

  useEffect(() => {
    if (banner) {
      setShowThumbnail(banner?.showThumbnail || false);
      setShowArrow(banner?.showArrow || false);
      setShowIndicators(banner?.showIndicators || false);
    }
    if (banner?.data) setImagesData(banner?.data as ImageType[]);
  }, [banner]);

  if (loading) {
    return <Skeleton />;
  }

  return (
    <>
      <PageHeader
        title={t`Edit banner`}
        hasBackBtn
        rightSection={
          <div className="flex flex-row gap-2">
            <Button loading={updating} onClick={() => form.submit()} className="w-[200px]" type="primary">{t`Save`}</Button>
          </div>
        }
      />
      <Form
        form={form}
        key={data!.banner?.id}
        initialValues={data!.banner}
        layout="vertical"
        onFinish={(values) => {
          update({
            variables: {
              input: {
                id: id,
                ...values,
                data: imagesData,
              },
            },
          })
            .then(() => {
              notification.open({ message: t`Banner updated`, type: 'success' });
              refetch();
            })
            .catch(() => {
              notification.open({ message: t`Failed to update banner`, type: 'error' });
            });
        }}
      >
        <div className="flex flex-row gap-3">
          <Card
            className="w-full lg:w-2/3"
            title={t`Banner info`}
            extra={
              updating ? (
                <Spin />
              ) : (
                <Switch
                  checked={banner?.status}
                  onChange={(active) => update({ variables: { input: { id: id as string, status: active } } })}
                />
              )
            }
          >
            <Form.Item name="name" label={t`Name`} rules={[required]}>
              <Input placeholder={t`Name`} />
            </Form.Item>
            <Form.Item name="expiresAt" label={t`Expires at`}>
              <DayjsDatePicker showTime className="w-full" />
            </Form.Item>
            <Form.Item name="duration" label={t`Slider duration`} extra={t`Slider duration by milliseconds`} rules={[required]}>
              <InputNumber placeholder={t`Duration`} className="w-full" />
            </Form.Item>
            <Form.Item name="page" label={t`Page`} rules={[required]}>
              <Input placeholder={t`Page link`} />
            </Form.Item>
            <Form.Item name="showArrow" label={t`Show arrow`}>
              <Switch
                checked={showArrow}
                onChange={(val) => {
                  setShowArrow(val);
                  form.setFieldValue('showArrow', val);
                }}
              />
            </Form.Item>
            <Form.Item name="showThumbnail" label={t`Show thumbnail`}>
              <Switch
                checked={showThumbnail}
                onChange={(val) => {
                  setShowThumbnail(val);
                  form.setFieldValue('showThumbnail', val);
                }}
              />
            </Form.Item>
            <Form.Item name="showIndicators" label={t`Show indicators`}>
              <Switch
                checked={showIndicators}
                onChange={(val) => {
                  setShowIndicators(val);
                  form.setFieldValue('showIndicators', val);
                }}
              />
            </Form.Item>
            <BannerImages
              data={imagesData}
              updateImageData={(values) => {
                setImagesData(values);
              }}
            />
          </Card>
        </div>
      </Form>
    </>
  );
}
