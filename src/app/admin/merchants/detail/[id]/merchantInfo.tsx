import React from 'react';
import { FiEyeOff } from 'react-icons/fi';
import { LuEye } from 'react-icons/lu';
import { t } from '@lingui/core/macro';
import { Descriptions, Modal, Tag } from 'antd';
import Image from 'next/image';

import './merchantDetail.css';

import {
  renderContractStatus,
  renderContractType,
  renderSettlementTransferType,
} from '@/app/[locale]/backoffice/merchants/components/enumHelper';
import Panel from '@/components/template/common/Panel';
import { GetMerchantDetailWithStoreUsersQuery } from '@/gql/query/merchant/merchantDetail.generated';
import { dateFormatWithoutTime } from '@/utils/helpers';
type MerchantStatsProps = {
  data: GetMerchantDetailWithStoreUsersQuery['merchant'];
};

const DEFAULT_NOT_FOUND_IMAGE_URL = '/notfound.png';
export default function MerchantInfo({ data }: MerchantStatsProps) {
  const [showContract, setShowContract] = React.useState(false);
  if (data?.__typename !== 'Merchant') return null;

  return (
    <Panel>
      <div className="flex flex-row gap-2">
        <div className="relative h-[120px] w-[120px] overflow-hidden rounded-md">
          <Image
            src={data?.image?.url ? data.image.url : DEFAULT_NOT_FOUND_IMAGE_URL}
            alt="merchant name"
            layout="fill"
            sizes="100%, 100%"
            placeholder="empty"
          />
          {data?.logo?.url && (
            <div className="absolute flex h-full w-full items-center justify-center bg-black-2/40">
              <Image
                src={data?.logo?.url ? data.logo.url : DEFAULT_NOT_FOUND_IMAGE_URL}
                alt="merchant logo"
                width={40}
                height={40}
                placeholder="empty"
              />
            </div>
          )}
        </div>
        <div className="flex flex-grow flex-col gap-1 p-4">
          <div className="flex w-full flex-row justify-between">
            <p className="text-2xl font-bold text-black">{data?.name}</p>
          </div>

          <Descriptions.Item className="flex flex-grow flex-col gap-1 p-4">
            <p className="text-md text-black">
              {t`Sum of stores`}: {data?.storesCount}
            </p>
          </Descriptions.Item>
          <Descriptions.Item label={t`Status`} className="flex flex-grow flex-col gap-1 p-4">
            <p className="text-md font-bold text-black">
              {data?.contract?.url ? (
                <Tag color="green">{t`Contract attached`} </Tag>
              ) : (
                <Tag color="red">{t`No contract attached`} </Tag>
              )}
            </p>
          </Descriptions.Item>
        </div>
      </div>

      <Descriptions title={t`General information`} bordered className="pt-4">
        <Descriptions.Item label={t`Contract number`}>
          <div className="flex items-center gap-2">
            {data?.contract?.url ? <LuEye color="blue" /> : <FiEyeOff color="red" />}
            <p
              className="cursor-pointer font-bold text-primary"
              onClick={() => (data?.contract?.url ? setShowContract(true) : false)}
            >
              {data?.contractNumber}
            </p>
          </div>
        </Descriptions.Item>
        <Descriptions.Item label={t`Register ID`}>
          <p className="text-md font-bold text-black">{data?.register}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Contract type`}>{renderContractType(data?.contractType)}</Descriptions.Item>
        <Descriptions.Item label={t`Fee`}>
          <p className="text-md font-bold text-black">{data?.feePercent}%</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Settlement day`}>
          <p className="text-md font-bold text-black">{data?.settlementDay}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Settlement transfer type`}>
          <p className="text-md font-bold text-black">{renderSettlementTransferType(data?.settlementTransferType)}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Status`}>
          <p className="text-md font-bold text-black">{renderContractStatus(data?.contractStatus)} </p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Phone`}>
          <p className="text-md font-bold text-black">{data?.phone}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Email`}>
          <p className="text-md font-bold text-black">{data?.email}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Timetable`}>
          <p className="text-md font-bold text-black">{data?.timetable}</p>
        </Descriptions.Item>
        <Descriptions.Item span={2} label={t`Contractor name`}>
          <p className="text-md font-bold text-black">{data?.contractorName}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Contract created date`}>
          <p className="text-md font-bold text-black">{dateFormatWithoutTime(data?.contractCreateDate)}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Contract end date`}>
          <p className="text-md font-bold text-black">{dateFormatWithoutTime(data?.contractEndDate)}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Contract expire date`}>
          <p className="text-md font-bold text-black">{dateFormatWithoutTime(data?.contractExtensionDate)}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Only for premium users`}>
          <p className="text-md font-bold text-black">
            {data?.isOnlyPremium ? <Tag color="green">{t`Yes`}</Tag> : <Tag color="red">{t`No`}</Tag>}
          </p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Lock SPC`}>
          <p className="text-md font-bold text-black">
            {data?.isLockSpc ? <Tag color="green">{t`Yes`}</Tag> : <Tag color="red">{t`No`}</Tag>}
          </p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Is show`}>
          <p className="text-md font-bold text-black">
            {data?.isShow ? <Tag color="green">{t`Yes`}</Tag> : <Tag color="red">{t`No`}</Tag>}
          </p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Address`}>
          <p className="text-md font-bold text-black">{data?.address}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Description`}>
          <p className="text-md font-bold text-black">{data?.description}</p>
        </Descriptions.Item>
      </Descriptions>

      <Descriptions title={t`Contact information`} bordered className="pt-4">
        <Descriptions.Item label={t`Signature name`}>
          <p className="text-md font-bold text-black">{data?.signatureName}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Signature position`}>
          <p className="text-md font-bold text-black">{data?.signaturePosition}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Signature phone`}>
          <p className="text-md font-bold text-black">{data?.signaturePhone}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Signature email`}>
          <p className="text-md font-bold text-black">{data?.signatureEmail}</p>
        </Descriptions.Item>
        <Descriptions.Item label={t`Signature address`}>
          <p className="text-md font-bold text-black">{data?.signatureAddress}</p>
        </Descriptions.Item>
      </Descriptions>
      {showContract && (
        <Modal open onCancel={() => setShowContract(false)} width="1000px" footer={false}>
          <iframe className="h-[1000px] w-full" src={data?.contract?.url}></iframe>
        </Modal>
      )}
    </Panel>
  );
}
