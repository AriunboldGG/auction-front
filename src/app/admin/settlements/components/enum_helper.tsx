import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { BankTransferStatus, SettlementStatus } from '@/gql/graphql';

function RenderStatusAsTagForGrid(value: SettlementStatus) {
  return <Tag color={mapColorOfStatus(value)}>{mapTranslationOfStatus(value)}</Tag>;
}

function mapColorOfStatus(value: SettlementStatus): string {
  switch (value) {
    case SettlementStatus.Pending:
      return 'warning';
    case SettlementStatus.Transferred:
      return 'success';
    case SettlementStatus.Skipped:
      return 'volcano';
    case SettlementStatus.Failed:
      return 'red';
    default:
      return 'default';
  }
}

function mapTranslationOfStatus(value: SettlementStatus): string {
  switch (value) {
    case SettlementStatus.Pending:
      return t`Pending`;
    case SettlementStatus.Transferred:
      return t`Deposited`;
    case SettlementStatus.Failed:
      return t`Failed`;
    case SettlementStatus.Skipped:
      return t`Skipped`;
    default:
      return t`Unknown`;
  }
}

const renderSettlementType = (value?: String) => {
  switch (value) {
    case 'Settlement::Settlement::Full':
      return <Tag color="blue">{t`Full`}</Tag>;
    case 'Settlement::Settlement::PerInvoice':
      return <Tag color="purple">{t`Per invoice`}</Tag>;
    default:
      return <Tag>{t`Unknown`}</Tag>;
  }
};

const renderBankTransferStatus = (status: string) => {
  switch (status) {
    case BankTransferStatus.Failed:
      return <Tag color="red">{t`Failed`}</Tag>;
    case BankTransferStatus.Pending:
      return <Tag color="yellow">{t`Pending`}</Tag>;
    case BankTransferStatus.Sent:
      return <Tag color="green">{t`Sent`}</Tag>;
    case BankTransferStatus.Sending:
      return <Tag color="orange">{t`Sending`}</Tag>;
    default:
      return <Tag>{status}</Tag>;
  }
};

enum SettlementType {
  Full = 'Settlement::Settlement::Full',
  PerInvoice = 'Settlement::Settlement::PerInvoice',
}

export {
  mapColorOfStatus,
  mapTranslationOfStatus,
  renderBankTransferStatus,
  renderSettlementType,
  RenderStatusAsTagForGrid,
  SettlementType,
};
