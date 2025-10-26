import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { LoanModificationWithdrawStatus, LoanStatus } from '@/gql/graphql';

function RenderStatusAsTagForGrid(value: LoanStatus) {
  return (
    <Tag className="mr-0" color={mapColorOfStatus(value)}>
      {mapLoanStatusTranslation(value)}
    </Tag>
  );
}

function mapColorOfStatus(value: LoanStatus | string): string {
  switch (value) {
    case LoanStatus.Active:
      return 'success';
    case LoanStatus.Canceled:
      return 'volcano';
    case LoanStatus.Closed:
      return 'blue';
    case LoanStatus.Expired:
      return 'red';
    case LoanStatus.Pending:
      return 'warning';
    case LoanStatus.Refunded:
      return 'default';
    case LoanStatus.Rejected:
      return 'error';
    case LoanStatus.SystemRejected:
      return 'red';
    default:
      return 'default';
  }
}

function mapLoanStatusTranslation(value: LoanStatus | string): string {
  switch (value) {
    case LoanStatus.Active:
      return t`Active`;
    case LoanStatus.Canceled:
      return t`Canceled`;
    case LoanStatus.Closed:
      return t`Closed`;
    case LoanStatus.Expired:
      return t`Expired`;
    case LoanStatus.Pending:
      return t`Pending`;
    case LoanStatus.Refunded:
      return t`Refunded`;
    case LoanStatus.Rejected:
      return t`Rejected`;
    case LoanStatus.SystemRejected:
      return t`System rejected`;
    default:
      return t`Unknown`;
  }
}

function RenderWithdrawStatusForGrid(value: LoanModificationWithdrawStatus) {
  switch (value) {
    case LoanModificationWithdrawStatus.Pending:
      return <Tag className="mr-0" color="gold">{t`Pending`}</Tag>;
    case LoanModificationWithdrawStatus.Success:
      return <Tag className="mr-0" color="green">{t`Success`}</Tag>;
    case LoanModificationWithdrawStatus.Failed:
      return <Tag className="mr-0" color="volcano">{t`Failed`}</Tag>;
  }
}

export { mapColorOfStatus, mapLoanStatusTranslation, RenderStatusAsTagForGrid, RenderWithdrawStatusForGrid };
