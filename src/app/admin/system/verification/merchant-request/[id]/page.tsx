'use client';

import React, { useContext, useEffect, useState } from 'react';
import { FaAngleLeft } from 'react-icons/fa6';
import { MdOutlineStackedLineChart } from 'react-icons/md';
import { t } from '@lingui/core/macro';
import { Button, Descriptions, Image, message, Skeleton } from 'antd';

import VerifyModal from '@/app/[locale]/backoffice/system/verification/merchant-request/verifyModal';
import { RenderStatusAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import placeholder from '@/assets/images/placeholder.jpg';
import { useParams, useRouter } from '@/components/navigation';
import { VerificationStatus } from '@/gql/graphql';
import { useRespondMerchantRequestMutation } from '@/gql/mutation/verification/merchantRequest/respond.generated';
import { useGetMerchantChangeableFieldsByIdQuery } from '@/gql/query/merchant/detail/merchantChangeableFieldsById.generated';
import { useGetMerchantRequestQuery } from '@/gql/query/verification/merchant_request.generated';
import { HasPermissionByRoleName } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../../../permissions_enum';

export default function InfoChangesUpdate() {
  const params = useParams();
  const { user } = useContext(UserContext);
  const router = useRouter();

  const [verifyModal, setVerifyModal] = useState(false);
  const { data, loading: requestLoading } = useGetMerchantRequestQuery({
    variables: { id: params.id?.toString()! },
    skip: !params.id,
  });

  const merchantRequest = data?.merchantRequest?.__typename === 'MerchantModifyRequest' ? data.merchantRequest : null;

  const { data: merchantData, loading: merchantLoading } = useGetMerchantChangeableFieldsByIdQuery({
    variables: { id: merchantRequest?.merchantId! },
    skip: !merchantRequest?.merchantId,
  });

  const merchant = merchantData?.merchant?.__typename === 'Merchant' ? merchantData.merchant : null;

  const [respond, { loading: responding }] = useRespondMerchantRequestMutation();
  const [deletingImages, setDeletingImages] = useState<number[]>([]);

  useEffect(() => {
    if (merchantRequest?.deletingSliderImageIds) setDeletingImages(merchantRequest.deletingSliderImageIds);
  }, [merchantRequest]);

  if (merchantLoading || requestLoading) {
    return <Skeleton active />;
  }

  return (
    <>
      <div className="mb-10 flex items-center">
        <MdOutlineStackedLineChart className="mr-4 h-8 w-8 rounded bg-primary p-0.5 text-white" />
        <h1 className="text-xl font-medium text-black">{t`Merchant modification request`}</h1>
      </div>

      <Button
        onClick={() => router.back()}
        type="text"
        icon={<FaAngleLeft size={16} className="text-black-2" />}
        className="mr-2.5"
      />

      <Descriptions
        className="my-7"
        bordered={true}
        size="small"
        items={[
          {
            key: '1',
            label: t`Merchant name`,
            children: merchantRequest?.merchantName,
            span: 24,
          },
          {
            key: '2',
            label: t`Status`,
            children: RenderStatusAsTagForGrid(merchantRequest?.status!),
            span: 24,
          },
          {
            key: '3',
            label: t`Requested reason`,
            labelStyle: { fontWeight: 'bold' },
            children: merchantRequest?.preferences.request_reason,
            span: 24,
          },
          {
            key: '4',
            label: t`Social profiles`,
            children: (
              <Descriptions
                layout="vertical"
                bordered={true}
                items={[
                  {
                    key: '1',
                    label: t`Facebook`,
                    children: (
                      <div className="flex flex-col">
                        <p className="text-gray-second">
                          {t`Previous`}: {merchant?.socialProfiles.facebook}
                        </p>
                        <p className="text-black">
                          {t`New`}: {merchantRequest?.socialProfiles.facebook}
                        </p>
                      </div>
                    ),
                    span: 24,
                  },
                  {
                    key: '2',
                    label: t`Instagram`,
                    children: (
                      <div className="flex flex-col">
                        <p className="text-gray-second">
                          {t`Previous`}: {merchant?.socialProfiles.instagram}
                        </p>
                        <p className="text-black">
                          {t`New`}: {merchantRequest?.socialProfiles.instagram}
                        </p>
                      </div>
                    ),
                    span: 24,
                  },
                  {
                    key: '3',
                    label: t`Website`,
                    children: (
                      <div className="flex flex-col">
                        <p className="text-gray-second">
                          {t`Previous`}: {merchant?.socialProfiles.website}
                        </p>
                        <p className="text-black">
                          {t`New`}: {merchantRequest?.socialProfiles.website}
                        </p>
                      </div>
                    ),
                    span: 24,
                  },
                ]}
              />
            ),
            span: 24,
          },
          {
            key: '5',
            label: t`Icon`,
            children: (
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-4">{t`Current`}</p>
                  <Image
                    alt="current image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchant?.icon?.url}
                    fallback={placeholder.src}
                  />
                </div>
                <div>
                  <p className="mb-4">{t`New`}</p>
                  <Image
                    alt="new image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchantRequest?.icon?.url}
                    fallback={placeholder.src}
                  />
                </div>
              </div>
            ),
            span: 24,
          },
          {
            key: '6',
            label: t`Logo`,
            children: (
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-4">{t`Current`}</p>
                  <Image
                    alt="current image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchant?.logo?.url}
                    fallback={placeholder.src}
                  />
                </div>
                <div>
                  <p className="mb-4">{t`New`}</p>
                  <Image
                    alt="new image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchantRequest?.logo?.url}
                    fallback={placeholder.src}
                  />
                </div>
              </div>
            ),
            span: 24,
          },
          {
            key: '7',
            label: t`Cover`,
            children: (
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-4">{t`Current`}</p>
                  <Image
                    alt="current image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchant?.image?.url}
                    fallback={placeholder.src}
                  />
                </div>
                <div>
                  <p className="mb-4">{t`New`}</p>
                  <Image
                    alt="new image"
                    width="auto"
                    className="object-cover object-center"
                    height={80}
                    src={merchantRequest?.image?.url}
                    fallback={placeholder.src}
                  />
                </div>
              </div>
            ),
            span: 24,
          },
          {
            key: '8',
            label: t`Slider images`,
            children: (
              <div className="flex flex-col">
                <div>
                  <p className="mb-2">{t`Current`}</p>
                  <div className="flex gap-4">
                    {merchant?.sliderImages?.map((image) => (
                      <div className="flex flex-col items-center gap-1" key={image.id}>
                        <Image
                          alt="current image"
                          width={80}
                          className={`object-cover object-center ${deletingImages.includes(image.id) ? 'border-2 border-danger' : ''}`}
                          height={80}
                          src={image.url}
                          fallback={placeholder.src}
                        />
                        {deletingImages.includes(image.id) ? t`Deleting` : ''}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 mt-4">{t`New`}</p>
                  <div className="flex gap-4">
                    {merchantRequest?.sliderImages?.map((image) => (
                      <div className="flex flex-col items-center gap-1" key={image.id}>
                        <Image
                          alt="current image"
                          width={80}
                          className="object-cover object-center"
                          height={80}
                          src={image.url}
                          fallback={placeholder.src}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
            span: 24,
          },
        ]}
      />
      {merchantRequest?.status === VerificationStatus.Pending &&
      HasPermissionByRoleName(user!, [RoleMatrixEnums['Verification::MerchantRequest.update']]) ? (
        <div className="flex flex-row justify-between gap-20">
          <Button
            size="large"
            danger
            loading={responding}
            onClick={() => {
              respond({ variables: { input: { respond: 'rejected', id: params.id?.toString()! } } }).then(() => {
                message.success(t`Verification submitted`);
                close();
              });
            }}
            className="w-1/2"
          >{t`Reject`}</Button>
          <Button size="large" onClick={() => setVerifyModal(true)} type="primary" className="w-1/2">{t`Verify`}</Button>
        </div>
      ) : (
        <></>
      )}
      {verifyModal && <VerifyModal verification={merchantRequest} close={() => setVerifyModal(false)} />}
    </>
  );
}
