import { t } from '@lingui/core/macro';
import { Button, Modal, notification } from 'antd';
import dayjs from 'dayjs';

import { RenderStatusAsTagForGrid } from '@/app/[locale]/backoffice/system/verification/loan-modification/components/enum_helper';
import { RenderTypeAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import GraphGrid from '@/components/ag-grid/GraphGrid';
import { LoanModificationModifyType, LoanModificationVerification, VerificationStatus } from '@/gql/graphql';
import { useLoanModifyRequestDestroyMutation } from '@/gql/mutation/verification/loanModifyRequest/destroy.generated';
import { useLoanModifyRespondMutation } from '@/gql/mutation/verification/loanModifyRequest/respond.generated';
import { useGetLoanByIdQuery } from '@/gql/query/loan/getLoanById.generated';
import { formatMoney } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';

interface RequestConfirmModalProps {
  gridRef: React.RefObject<GraphGrid>;
  close: () => void;
  data: LoanModificationVerification;
  visible: boolean;
}

export default function RequestConfirmModal({ gridRef, close, data, visible }: RequestConfirmModalProps) {
  const loanGidTemplate = 'gid://store-pay/Loan::Loan::Regular/';
  const {
    data: loanData,
    loading: loanLoading,
    error,
  } = useGetLoanByIdQuery({
    variables: {
      id: btoa(loanGidTemplate + data?.preferences?.loan_id),
      product: true,
    },
    skip: !data,
  });

  const loan = loanData?.loan?.__typename === 'LoanRegular' ? loanData?.loan : undefined;

  const [deleteRequest] = useLoanModifyRequestDestroyMutation();
  const [respondRequest, { loading: approveLoading }] = useLoanModifyRespondMutation();

  if (error) {
    notification.open({ type: 'error', message: t`Error`, description: error.message });
  }

  function confirmRequest() {
    if (data.status !== VerificationStatus.Pending) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Request is not pending` });
    }

    respondRequest({
      variables: {
        input: {
          id: data.id,
          respondStatus: VerificationStatus.Verified,
        },
      },
    }).then(() => {
      notification.open({
        type: 'success',
        message: t`Request approved`,
        description: t`Pending request has been approved, see loan modify details`,
      });
      gridRef.current?.api.refreshServerSide();
      close();
    });
  }

  function deleteLoanModifyRequest() {
    if (data.status !== VerificationStatus.Pending) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Request is not pending` });
    }

    deleteRequest({
      variables: {
        input: {
          id: data.id,
        },
      },
    }).then(() => {
      notification.open({ type: 'success', message: t`Request deleted`, description: t`Pending request has been deleted` });
      gridRef.current?.api.refreshServerSide();
      close();
    });
  }

  function rejectRequest() {
    if (data.status !== VerificationStatus.Pending) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Request is not pending` });
    }

    respondRequest({
      variables: {
        input: {
          id: data.id,
          respondStatus: VerificationStatus.Rejected,
        },
      },
    }).then(() => {
      notification.open({ type: 'success', message: t`Request rejected`, description: t`Pending request has been rejected` });
      gridRef.current?.api.refreshServerSide();
      close();
    });
  }

  return (
    <Modal
      loading={loanLoading}
      open={visible}
      onCancel={close}
      destroyOnClose
      closable={true}
      footer={[
        <Button key="back" onClick={close}>{t`Cancel`}</Button>,
        <Button
          key="submit"
          className={`${data?.status === VerificationStatus.Verified ? 'hidden' : ''}`}
          type="primary"
          onClick={confirmRequest}
          loading={approveLoading}
        >
          {t`Approve`}
        </Button>,
      ]}
    >
      <h1 className="text-center text-title-md text-black">
        {data?.preferences.modify_type === LoanModificationModifyType.Refund && t`Confirm loan amount refund request`}
        {data?.preferences.modify_type !== LoanModificationModifyType.Refund && t`Confirm loan amount change request`}
      </h1>
      <p className="my-4 text-center">
        {t`Request type`}: {RenderTypeAsTagForGrid(data?.preferences.modify_type)}
      </p>

      <div className="grid grid-cols-2 gap-2 rounded bg-gray-3 p-4 shadow-2">
        <p>{t`Purchase id`}</p>
        <p>{data?.preferences.loan_number}</p>

        <p>{t`Purchase status`}</p>
        <p>{RenderStatusAsTagForGrid(loan?.status!)}</p>

        <p>{t`Phone number`}</p>
        <p>{formatNumberWithSeparator(loan?.user?.phone, 4, ' ')}</p>

        <p>{t`Product`}</p>
        <p>{loan?.product?.name}</p>

        <p>{t`Loan amount`}</p>
        <p>{formatMoney(data?.preferences.loan_amount)}</p>

        <p>
          {data?.preferences.modify_type === LoanModificationModifyType.Refund && t`Refunding amount`}
          {data?.preferences.modify_type !== LoanModificationModifyType.Refund && t`Changing amount`}
        </p>
        <p>{formatMoney(data?.preferences.amount)}</p>

        <p>{t`Requested date`}</p>
        <p>{dayjs(data?.createdAt).format('YYYY-MM-DD HH:mm:ss')}</p>
      </div>

      <div className="flex items-center justify-between">
        <Button
          className="my-4 text-danger"
          color="danger"
          disabled={data?.status !== VerificationStatus.Pending}
          onClick={rejectRequest}
        >{t`Reject request`}</Button>

        <Button
          className="my-4 text-danger"
          color="danger"
          disabled={data?.status !== VerificationStatus.Pending}
          onClick={deleteLoanModifyRequest}
        >{t`Delete request`}</Button>
      </div>
    </Modal>
  );
}
