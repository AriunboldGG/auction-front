import React from 'react';
import { BsPassport } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';
// import { FaArrowTrendDown } from 'react-icons/fa6';
// import { HiOutlineDocumentPlus } from 'react-icons/hi2';
import { LiaFileSignatureSolid } from 'react-icons/lia';
import { MdOutlineDoNotDisturbAlt } from 'react-icons/md';
import { PiSignatureLight } from 'react-icons/pi';
import { t } from '@lingui/core/macro';
import type { PopconfirmProps } from 'antd';
import { Button, Descriptions, Empty, message, Popconfirm, Tag, Tooltip, Typography } from 'antd';

import { renderKycStatus } from '@/app/[locale]/backoffice/clients/components/renderHelpers';
import {
  ChangeStateAction,
  ContactRelation,
  ContactRelationTwo,
  Education,
  Gender,
  MaritalStatus,
  StartingPeriod,
} from '@/gql/graphql';
import { useUserChangeStateMutation } from '@/gql/mutation/user/userChangeState.generated';
// import { useUserRejectDocumentsMutation } from '@/gql/mutation/user/userRejectDoc.generated';
import { GetUserQuery } from '@/gql/query/user/getUser.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';
import { enumStringToReadable } from '@/utils/helper/enumStringToReadable';

const { Paragraph } = Typography;

type UserStatProps = {
  data: GetUserQuery['user'];
};

const getTranslatedRelation = (contactRelation1?: ContactRelation): string => {
  switch (contactRelation1) {
    case ContactRelation.Partner:
      return t`Partner`;
    case ContactRelation.HusbandOrWife:
      return t`HusbandOrWife`;
    case ContactRelation.Family:
      return t`Family`;
    case ContactRelation.Child:
      return t`Child`;
    case ContactRelation.Sibling:
      return t`Sibling`;
    case ContactRelation.Friend:
      return t`Friend`;
    case ContactRelation.Colleague:
      return t`Colleague`;
    case ContactRelation.Neighbour:
      return t`Neighbour`;
    case ContactRelation.Other:
      return t`Other`;
    case ContactRelation.OtherFamilyMembers:
      return t`Other family members`;
    default:
      return '';
  }
};

const getTranslatedRelation2 = (contactRelation2?: ContactRelationTwo): string => {
  switch (contactRelation2) {
    case ContactRelationTwo.Partner:
      return t`Partner`;
    case ContactRelationTwo.HusbandOrWife:
      return t`HusbandOrWife`;
    case ContactRelationTwo.Family:
      return t`Family`;
    case ContactRelationTwo.Child:
      return t`Child`;
    case ContactRelationTwo.Sibling:
      return t`Sibling`;
    case ContactRelationTwo.Friend:
      return t`Friend`;
    case ContactRelationTwo.Colleague:
      return t`Colleague`;
    case ContactRelationTwo.Neighbour:
      return t`Neighbour`;
    case ContactRelationTwo.Other:
      return t`Other`;
    case ContactRelationTwo.OtherFamilyMembers:
      return t`Other family members`;
    default:
      return '';
  }
};

const getTranslatedEducation = (education?: Education): string => {
  switch (education) {
    case Education.NoSchooling:
      return t`No schooling`;
    case Education.EarlyChildhoodEducation:
      return t`Early childhood education`;
    case Education.PrimaryEducation:
      return t`Primary education`;
    case Education.LowerSecondaryEducation:
      return t`Lower secondary education`;
    case Education.UpperSecondaryEducation:
      return t`Upper secondary education`;
    case Education.MastersOrEquivalentLevel:
      return t`Masters or equivalent level`;
    case Education.BachelorsOrEquivalentLevel:
      return t`Bachelors or equivalent level`;
    case Education.DoctoralOrEquivalentLevel:
      return t`Doctors or equivalent level`;
    case Education.NotElsewhereClassified:
      return t`Not elsewhere classified`;
    default:
      return '';
  }
};
const getTranslatedDuration = (startingPeriod?: StartingPeriod): string => {
  switch (startingPeriod) {
    case StartingPeriod.LessThan_1Year:
      return t`Less than 1 year`;
    case StartingPeriod.OneToThreeYears:
      return t`One to three years`;
    case StartingPeriod.ThreeToFiveYears:
      return t`Three to five years`;
    case StartingPeriod.FiveToTenYears:
      return t`Five to ten years`;
    case StartingPeriod.MoreThanTenYears:
      return t`More than ten years`;
    default:
      return t`Unknown period`;
  }
};

const getGender = (gender?: Gender): string => {
  switch (gender) {
    case Gender.Male:
      return t`Male`;
    case Gender.Female:
      return t`Female`;
    case Gender.Undefined:
      return t`Undefined`;
    default:
      return '';
  }
};

const getTranslatedMaritalStatus = (maritalStatus?: MaritalStatus): string => {
  switch (maritalStatus) {
    case MaritalStatus.Single:
      return t`Single`;
    case MaritalStatus.RegisteredPartnership:
      return t`Registered partnership`;
    case MaritalStatus.InCertainCases:
      return t`In certain cases`;
    case MaritalStatus.Married:
      return t`Married`;
    case MaritalStatus.Widowed:
      return t`Widowed`;
    case MaritalStatus.Separated:
      return t`Separated`;
    case MaritalStatus.Divorced:
      return t`Divorced`;
    default:
      return '';
  }
};

const pStyle: React.CSSProperties = { color: 'black', fontWeight: 'bold', marginBottom: 0 };

// to No schooling
export default function UserInfo({ data }: UserStatProps) {
  const user = data?.__typename === 'User' ? data : null;

  const isAdditionalInfoEmpty = user?.kycs && user?.kycs.length === 0; // check if kycs is empty
  const isAddressEmpty = user?.address == null; // check if address is empty
  const note = user?.note ?? '';

  const [update] = useUserChangeStateMutation();

  const generalInfo = [
    { key: '1', label: t`Full name`, children: user?.fullName },
    { key: '14', label: t`Family name`, children: <Paragraph style={pStyle}>{user?.familyName}</Paragraph> },
    { key: '3', label: t`Last name`, children: user?.lastName },
    { key: '2', label: t`First name`, children: user?.firstName },
    { key: '4', label: t`Username`, children: user?.username },
    {
      key: '5',
      label: t`Email`,
      children: (
        <Paragraph style={pStyle} copyable>
          {user?.email}
        </Paragraph>
      ),
    },
    {
      key: '6',
      label: t`Phone number`,
      children: (
        <Paragraph style={pStyle} copyable>
          {user?.phone}
        </Paragraph>
      ),
    },
    { key: '7', label: t`Birthday`, children: user?.birthday },
    { key: '8', label: t`Gender`, children: getGender(user?.gender) },
    {
      key: '9',
      label: t`Email or phone confirmed`,
      children: <Tag color={user?.confirmed ? 'green' : 'red'}> {user?.confirmed ? t`Yes` : t`No`}</Tag>,
    },
    { key: '10', label: t`Nationality`, children: user?.region?.name },
    {
      key: '11',
      label: t`Citizen ID number`,
      children: (
        <Paragraph style={pStyle} copyable>
          {user?.citizenIdNumber}
        </Paragraph>
      ),
    },
    {
      key: '12',
      label: t`Civil ID`,
      children: (
        <Paragraph style={pStyle} copyable>
          {user?.civilId}
        </Paragraph>
      ),
    },
    { key: '13', label: t`State`, children: renderKycStatus({ value: user?.state }) },

    {
      key: '15',
      label: t`User ID`,
      children: (
        <Paragraph style={pStyle} copyable>
          {formatGidToInt(user?.id ?? '')}
        </Paragraph>
      ),
    },
    { key: '16', label: t`Note`, children: <Tag color="red">{note}</Tag> },
  ];

  const walletInfo = [
    {
      key: '1',
      label: t`Current limit`,
      children: (
        <Tag style={pStyle} color="blue">
          {formatMoney(user?.maxLimit, user?.region?.name === 'Indonesia' ? 'Rp' : '₮')}
        </Tag>
      ),
      // children: <Title level={5}> {formatMoney(user?.maxLimit, user?.region?.name === 'Indonesia' ? 'Rp' : '₮')}</Title> ,
    },
    {
      key: '2',
      label: t`Possible credit rights`,
      children: (
        <Tag style={pStyle} color="green">
          {formatMoney(user?.currentLimit, user?.region?.name === 'Indonesia' ? 'Rp' : '₮')}
        </Tag>
      ),
    },
    { key: '3', label: t`Level`, children: user?.loyaltyCategory?.name },
  ];

  const spcWallet = [
    {
      key: '1',
      label: t`SPC amount`, //'SPC хэмжээ',
      children: formatMoney(user?.spcWallet?.balance, ''),
    },
    {
      key: '2',
      label: t`Locked SPC amount`, //'Түгжээтэй SPC хэмжээ',
      children: formatMoney(user?.spcWallet?.lockedAmount, ''),
    },
    {
      key: '3',
      label: t`SPC available balance`, //'SPC боломжит үлдэгдэл',
      children: formatMoney(user?.spcWallet?.availableAmount, ''),
    },
  ];

  const addressInfo = [
    { key: '1', label: t`City`, children: user?.address?.city },
    { key: '2', label: t`District name`, children: user?.address?.districtName },
    { key: '3', label: t`Quarter name`, children: user?.address?.quarterName },
    { key: '4', label: t`Street`, children: user?.address?.street },
    { key: '5', label: t`Village`, children: user?.address?.village },
    { key: '6', label: t`Apartment`, children: user?.address?.apartment },
    { key: '7', label: t`Address`, children: user?.address?.address },
  ];

  const additionalInfo =
    user?.kycs
      ?.map(
        (
          {
            companyAddress,
            companyName,
            department,
            education,
            industry,
            maritalStatus,
            numberOfChildren,
            passportAddress,
            position,
            salaryIncome,
            startingPeriod,
          },
          i,
        ) => [
          { key: `${i}-1`, width: 220, label: t`Education`, children: getTranslatedEducation(education) },
          { key: `${i}-2`, label: t`Marital status`, width: 150, children: getTranslatedMaritalStatus(maritalStatus) },
          { key: `${i}-3`, label: t`Number of children`, children: enumStringToReadable({ str: numberOfChildren }) },
          { key: `${i}-5`, label: t`Starting period`, children: getTranslatedDuration(startingPeriod) },
          { key: `${i}-8`, label: t`Company address`, children: companyAddress },
          { key: `${i}-9`, label: t`Company name`, children: companyName },
          { key: `${i}-10`, label: t`Department`, children: department },
          { key: `${i}-11`, label: t`Industry`, children: industry },
          { key: `${i}-12`, label: t`Position`, children: position },
          { key: `${i}-13`, label: t`Salary income`, children: salaryIncome },
          { key: `${i}-14`, children: passportAddress, label: t`Passport address` },
        ],
      )
      .flat() ?? [];

  const contactRelation =
    user?.kycs
      ?.map((x, i) => [
        { key: `${i}-4`, label: t`Contact relation`, children: getTranslatedRelation(x?.contactRelation) },
        { key: `${i}-6`, label: t`Emergency contact name`, children: x?.emergencyContactName },
        { key: `${i}-7`, label: t`Emergency contact phone`, children: x?.emergencyContactPhone },
        { key: `${i}-4`, label: t`Contact relation 2`, children: getTranslatedRelation2(x?.contactRelationTwo) },
        { key: `${i}-6`, label: t`Emergency contact name 2`, children: x?.emergencyContactNameTwo },
        { key: `${i}-7`, label: t`Emergency contact phone 2`, children: x?.emergencyContactPhoneTwo },
      ])
      .flat() ?? [];

  const confirm: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.Verify } }).then(() =>
      message.success('User status updated successfully'),
    );
  };
  const confirmReject: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.Reject } }).then(() =>
      message.success('User status updated successfully'),
    );
  };
  const backToRequested: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.ApprovedRequested } }).then(() =>
      message.success('User status updated successfully'),
    );
  };
  const selfieToReject: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.IdentityFailed } }).then(() =>
      message.success('User status updated successfully'),
    );
  };
  const signatureToReject: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.SignatureFailed } }).then(() =>
      message.success('User status updated successfully'),
    );
  };
  const identitySignatureToReject: PopconfirmProps['onConfirm'] = () => {
    if (!data?.id) return console.error('User ID is undefined');
    update({ variables: { userId: data.id, action: ChangeStateAction.IdentitySignatureFailed } }).then(() =>
      message.success('User status updated successfully'),
    );
  };

  const cancel: PopconfirmProps['onCancel'] = () => message.error('Click on No');

  const isRequested = user?.state === 'REQUESTED';
  const isVerified = user?.state === 'VERIFIED';
  const tooltipMessage = isRequested ? '' : 'Хэрэглэгчийн төлөв "REQUESTED" байх шаардлагатай байна.';
  const tooltipMsgToReq = isVerified ? '' : 'Хэрэглэгчийн төлөв "VERIFIED" байх шаардлагатай байна.';

  // @ts-ignore
  return (
    <div className="flex flex-col gap-5">
      <div className="mt-2 flex flex-wrap gap-2">
        <Popconfirm
          title="БАТАЛГААЖУУЛАХ"
          description="Тухайн хэрэглэгчийг татгалзахдаа итгэлтэй байна уу?"
          onConfirm={confirm}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMessage} placement="bottom">
            <Button icon={<FaCheckCircle />} disabled={!isRequested} type="primary">
              {t`Verify`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
        <Popconfirm
          title="ТАТГАЛЗАХ"
          description="Тухайн хэрэглэгчийг татгалзахдаа итгэлтэй байна уу"
          onConfirm={confirmReject}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMessage} placement="bottom">
            <Button icon={<MdOutlineDoNotDisturbAlt />} disabled={!isRequested} danger>
              {t`Reject`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
        <Popconfirm
          title="Cельфи зураг шаардлага хангаагүй төлөвт оруулах уу?"
          onConfirm={selfieToReject}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMessage} placement="bottom">
            <Button danger disabled={!isRequested} icon={<BsPassport />} type="dashed">
              {t`Selfie failed`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
        <Popconfirm
          title="Гарын үсэг шаардлага хангаагүй төлөвт оруулах уу?"
          onConfirm={signatureToReject}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMessage} placement="bottom">
            <Button danger disabled={!isRequested} icon={<PiSignatureLight />} type="dashed">
              {t`Signature failed`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
        <Popconfirm
          title="Cельфи зураг болон гарын үсэг шаардлага хангаагүй төлөвт оруулах уу?"
          onConfirm={identitySignatureToReject}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMessage} placement="bottom">
            <Button danger disabled={!isRequested} icon={<LiaFileSignatureSolid />} type="dashed">
              {t`Selfie and Signature failed`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
        <Popconfirm
          title="Зөвшөөрөл хүссэн төлөвт оруулах уу?"
          onConfirm={backToRequested}
          onCancel={cancel}
          okText="Тийм"
          cancelText="Үгүй"
        >
          <Tooltip title={tooltipMsgToReq} placement="bottom">
            <Button danger disabled={!isVerified} icon={<MdOutlineDoNotDisturbAlt />} type="dashed">
              {t`Requested`.toUpperCase()}
            </Button>
          </Tooltip>
        </Popconfirm>
      </div>
      <Descriptions bordered title={t`General information`} items={generalInfo} size="small" contentStyle={pStyle} />
      <Descriptions bordered title={t`Loan information`} items={walletInfo} size="small" contentStyle={pStyle} />
      <Descriptions bordered title={t`SPC information`} items={spcWallet} size="small" contentStyle={pStyle} />
      <Descriptions bordered title={t`Additional information`} size="small" contentStyle={pStyle}>
        {isAdditionalInfoEmpty ? (
          <Descriptions.Item span={3}>
            <Empty />
          </Descriptions.Item>
        ) : (
          additionalInfo.map((info) => (
            <Descriptions.Item key={info.key} label={info.label}>
              {info.children}
            </Descriptions.Item>
          ))
        )}
      </Descriptions>
      <Descriptions bordered title={t`Address information`} size="small" contentStyle={pStyle}>
        {/* Display old 3.0 address */}
        <Descriptions.Item span={3} label={`3.0` + ` ${t`Address`}`}>
          {user?.userAddress ? <p style={pStyle}>{user.userAddress}</p> : <Empty />}
        </Descriptions.Item>

        {/* Display new address information or empty state */}
        {isAddressEmpty ? (
          <Descriptions.Item span={3}>
            <Empty description={t`No address information available`} />
          </Descriptions.Item>
        ) : (
          addressInfo.map((info) => (
            <Descriptions.Item key={info.key} label={info.label}>
              {info.children}
            </Descriptions.Item>
          ))
        )}
      </Descriptions>
      <Descriptions bordered title={t`Contact information`} size="small" contentStyle={pStyle}>
        {isAdditionalInfoEmpty ? (
          <Descriptions.Item span={3}>
            <Empty />
          </Descriptions.Item>
        ) : (
          contactRelation.map((info) => (
            <Descriptions.Item key={info.key} label={info.label}>
              {info.children}
            </Descriptions.Item>
          ))
        )}
      </Descriptions>
    </div>
  );
}
