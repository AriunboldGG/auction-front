import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { Contract, ContractStatus, SettlementTransferType } from '@/gql/graphql';

const renderSettlementTransferType = (value?: SettlementTransferType) => {
  switch (value) {
    case SettlementTransferType.Full:
      return <Tag color="blue">{t`Full`}</Tag>;
    case SettlementTransferType.PerInvoice:
      return <Tag color="purple">{t`Per invoice`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

const renderContractType = (value?: Contract) => {
  switch (value) {
    case Contract.Company:
      return <Tag color="geekblue-inverse">{t`Company`}</Tag>;
    case Contract.Individual:
      return <Tag color="#d35400">{t`Individual`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

const renderContractStatus = (value?: ContractStatus) => {
  switch (value) {
    case ContractStatus.Active:
      return <Tag color="#28b463">{t`Active`}</Tag>;
    case ContractStatus.Inactive:
      return <Tag color="#e74c3c">{t`Inactive`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

export { renderContractStatus, renderContractType, renderSettlementTransferType };
