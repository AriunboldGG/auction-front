import React, { useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Descriptions, Modal, notification, Tag, Tooltip } from 'antd';

import VerifyModal from '@/app/[locale]/backoffice/system/verification/merchant-modification/verifyModal';
import { useRespondMerchantRequestBackofficeMutation } from '@/gql/mutation/verification/merchantRequestBackoffice/respond.generated';
import {
  GetMerchantRequestBackofficeQuery,
  useGetMerchantRequestBackofficeQuery,
} from '@/gql/query/verification/merchant_request_backoffice.generated';
import { HasPermissionByRoleName } from '@/utils/helper';
import { truncateString } from '@/utils/helpers';
import { useUser } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../../permissions_enum';

type MerchantModificationDetailProps = {
  id: string;
  close: () => void;
};

export default function MerchantModificationDetail({ id, close }: MerchantModificationDetailProps) {
  const { user } = useUser();
  const [verifyModal, setVerifyModal] = useState(false);
  const [showContract, setShowContract] = useState(false);

  const { data, loading } = useGetMerchantRequestBackofficeQuery({ variables: { id } });
  const mrb =
    data?.merchantRequestBackoffice?.__typename === 'MerchantModifyRequestBackoffice'
      ? data.merchantRequestBackoffice
      : undefined;
  const [respond, { loading: responding }] = useRespondMerchantRequestBackofficeMutation();

  if (loading) return <div>Loading</div>;

  return (
    <Modal
      width={800}
      title={t`Merchant modification verification`}
      onCancel={() => close()}
      open
      footer={
        mrb?.status === 'pending' &&
        HasPermissionByRoleName(user!, [RoleMatrixEnums['Verification::MerchantRequestBackoffice.create']]) ? (
          <div className="flex flex-row justify-between gap-20">
            <Button
              size="large"
              danger
              loading={responding}
              onClick={() => {
                respond({ variables: { input: { respond: 'rejected', id } } }).then(() => {
                  notification.success({ message: t`Verification submitted` });
                  close();
                });
              }}
              className="w-1/2"
            >{t`Reject`}</Button>
            <Button size="large" onClick={() => setVerifyModal(true)} type="primary" className="w-1/2">{t`Verify`}</Button>
          </div>
        ) : (
          <></>
        )
      }
    >
      <Descriptions
        className="my-7"
        bordered={true}
        size="small"
        items={[
          { key: '1', label: t`Merchant name`, children: mrb?.preferences.merchant_name, span: 24 },
          { key: '2', label: t`Fee percent`, children: `${mrb?.preferences.current_fee_percent}%`, span: 24 },
          { key: '3', label: t`Settlement day`, children: mrb?.preferences.current_settlement_day, span: 24 },
          { key: '4', label: t`Stores`, children: RenderStores(mrb), span: 24 },
          { key: '5', label: t`Requested reason`, children: mrb?.preferences.request_reason, span: 24 },
          {
            key: '6',
            label: t`Requested fee percent`,
            children: <Tag color="red">{mrb?.preferences.fee_percent}%</Tag>,
            span: 24,
          },
          {
            key: '6',
            label: t`Requested settlement delay`,
            children: <Tag color="red">{mrb?.preferences.settlement_day}</Tag>,
            span: 24,
          },
          {
            key: '7',
            label: t`Attached contract`,
            children: (
              <span className="cursor-pointer text-primary" onClick={() => setShowContract(true)}>
                {mrb?.contract?.attachmentFileName}
              </span>
            ),
            span: 24,
          },
        ]}
      />
      {showContract && (
        <Modal title={t`Contract`} onCancel={() => setShowContract(false)} open width={1200} footer={null}>
          <iframe src={mrb?.contract?.url} width="100%" height="800px" />
        </Modal>
      )}
      {verifyModal && <VerifyModal verification={mrb} close={() => setVerifyModal(false)} />}
    </Modal>
  );
}

function RenderStores(
  mrb?: Extract<
    GetMerchantRequestBackofficeQuery['merchantRequestBackoffice'],
    { __typename?: 'MerchantModifyRequestBackoffice' }
  >,
) {
  if (!mrb?.preferences.stores || mrb?.preferences.stores.length === 0) return <></>;
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
  const text = mrb.preferences.stores.map((store: any) => store.name);
  return (
    <Tooltip arrow title={text}>
      <span>{truncateString(text.join(', '), 50)}</span>
    </Tooltip>
  );
}
