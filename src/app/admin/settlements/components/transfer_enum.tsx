import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { BankTransferStatus } from '@/gql/graphql';

function RenderStatusAsTag(value: BankTransferStatus) {
  return <Tag color={mapColorOfStatus(value)}>{mapTranslationOfStatus(value)}</Tag>;
}

function mapColorOfStatus(value: BankTransferStatus): string {
  switch (value) {
    case BankTransferStatus.Pending:
      return 'warning';
    case BankTransferStatus.Sent:
      return 'success';
    case BankTransferStatus.Sending:
      return 'volcano';
    case BankTransferStatus.Failed:
      return 'red';
    default:
      return 'default';
  }
}

function mapTranslationOfStatus(value: BankTransferStatus): string {
  switch (value) {
    case BankTransferStatus.Pending:
      return t`Pending`;
    case BankTransferStatus.Sent:
      return t`Sent`;
    case BankTransferStatus.Failed:
      return t`Failed`;
    case BankTransferStatus.Sending:
      return t`Sending`;
    default:
      return t`Unknown`;
  }
}

export { mapColorOfStatus, mapTranslationOfStatus, RenderStatusAsTag };
