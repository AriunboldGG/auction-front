import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined,
  ExclamationCircleOutlined,
  MinusCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { KycState, Status } from '@/gql/graphql';

// const { Text } = Typography;

const renderKycStatus = ({ value }: { value: KycState | undefined }) => {
  switch (value) {
    case KycState.Pending:
      return <Tag color="#0078FF">{t`PENDING`}</Tag>;
    case KycState.KycProcessing:
      return <Tag color="#FB9316">{t`KYC PROCESSING`}</Tag>;
    case KycState.KycVerified:
      return <Tag color="#41AB1D">{t`KYC VERIFIED`}</Tag>;
    case KycState.KycRejected:
      return <Tag color="#BD3100">{t`KYC REJECTED`}</Tag>;
    // case KycState.AddressApproved:
    //   return <Tag color="#04B7B9">{t`ADDRESS APPROVED`}</Tag>;
    case KycState.InfoApproved:
      return <Tag color="#07A4E3">{t`INFO APPROVED`}</Tag>;
    case KycState.AutoRejected:
      return <Tag color="#AF2200">{t`AUTO REJECTED`}</Tag>;
    case KycState.Requested:
      return <Tag color="#E7881D">{t`REQUESTED`}</Tag>;
    case KycState.Refused:
      return <Tag color="#FA2962">{t`REFUSED`}</Tag>;
    case KycState.Freeze:
      return <Tag color="#5092D5">{t`FREEZE`}</Tag>;
    case KycState.Blacklisted:
      return <Tag color="#5D0909">{t`BLACKLISTED`}</Tag>;
    case KycState.WaitingSignatureVerification:
      return <Tag color="blue">{t`WAITING USER SIGNATURE`}</Tag>;
    case KycState.Verified:
      return <Tag color="#00B53C">{t`VERIFIED`}</Tag>;
    case KycState.Rejected:
      return <Tag color="#FF0000">{t`REJECTED`}</Tag>;
    case KycState.IdentityFailed:
      return <Tag color="#fe560c">{t`IDENTITY FAILED`}</Tag>;
    case KycState.SignatureFailed:
      return <Tag color="#e34500">{t`SIGNATURE FAILED`}</Tag>;
    case KycState.IdentitySignatureFailed:
      return <Tag color="#f73c3c">{t`IDENTITY AND SIGNATURE FAILED`}</Tag>;
    // case KycState.MissingDocuments:
    //   return <Tag color="orange">{t`MISSING DOCUMENTS`}</Tag>;
    case KycState.ReCreditScoreCalculated:
      return <Tag color="#00e2c7">{t`RECREDIT SCORE CALCULATED`}</Tag>;
    // case KycState.MerchantUserPending:
    //   return <Tag color="blue">{t`MERCHANT USER`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

const renderStatus = ({ value }: ICellRendererParams) => {
  switch (value) {
    case Status.Active:
      return <Tag icon={<CheckCircleOutlined />} color="green">{t`Active`}</Tag>;
    case Status.Banned:
      return <Tag icon={<CloseCircleOutlined />} color="red">{t`Banned`}</Tag>;
    case Status.Deleted:
      return <Tag icon={<CloseOutlined />} color="volcano">{t`Deleted`}</Tag>;
    case Status.Pending:
      return <Tag icon={<SyncOutlined spin />} color="blue">{t`Pending`}</Tag>;
    case Status.Suspended:
      return <Tag icon={<ExclamationCircleOutlined />} color="orange">{t`Suspended`}</Tag>;
    case Status.Inactive:
      return <Tag icon={<MinusCircleOutlined />}>{t`Inactive`}</Tag>;
    default:
      return <Tag color="default">{t`Unknown`}</Tag>;
  }
};

const renderConfirm = ({ value }: ICellRendererParams) =>
  value === true ? <Tag color="green">{t`Confirmed`}</Tag> : <Tag color="red">{t`Not confirmed`}</Tag>;

// const noteContent = (
//   value:
//     | string
//     | number
//     | boolean
//     | React.ReactElement<any, string | React.JSXElementConstructor<any>>
//     | Iterable<React.ReactNode>
//     | React.ReactPortal
//     | React.PromiseLikeOfReactNode
//     | null
//     | undefined,
// ) => (
//   <Card style={{ width: 300 }}>
//     <Text strong type="danger">
//       {' '}
//       Storepay:{' '}
//     </Text>
//     <Text strong> {value}</Text>
//   </Card>
// );

const renderResponse = ({ value }: ICellRendererParams): JSX.Element | null => {
  if (value === null || value === undefined) {
    return null;
  }
  return (
    <Tag icon={<ExclamationCircleOutlined />} color="warning">
      {value}
    </Tag>
    // <Popover placement="left" content={noteContent(value)}>
    //   {value}
    //   {/*<Tag icon={<ExclamationCircleOutlined />} color="warning">*/}
    //   {/*  {value}*/}
    //   {/*</Tag>*/}
    // </Popover>
  );
};

export { renderConfirm, renderKycStatus, renderResponse, renderStatus };
