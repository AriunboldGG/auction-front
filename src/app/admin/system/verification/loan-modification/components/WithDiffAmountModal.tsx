import { useState } from 'react';
import { FaMoneyBillTransfer } from 'react-icons/fa6';
import { GrCheckboxSelected } from 'react-icons/gr';
import { MdAccountBalance } from 'react-icons/md';
import { RiBankFill } from 'react-icons/ri';
import { SlRefresh } from 'react-icons/sl';
import { t } from '@lingui/core/macro';
import { Button, Form, Modal, notification, Select, Tabs } from 'antd';
import dayjs from 'dayjs';

import { RenderStatusAsTag } from '@/app/[locale]/backoffice/settlements/components/transfer_enum';
import CreateBankAccount from '@/app/[locale]/backoffice/system/verification/loan-modification/components/CreateBankAccount';
import {
  RenderStatusAsTagForGrid,
  RenderWithdrawStatusForGrid,
} from '@/app/[locale]/backoffice/system/verification/loan-modification/components/enum_helper';
import { RenderTypeAsTagForGrid } from '@/app/[locale]/merchant-web/disputes/components/enum_helper';
import AgGridSimple from '@/components/ag-grid/AgGridSimple';
import GraphGrid from '@/components/ag-grid/GraphGrid';
import { BankTransferStatus, LoanModification, LoanModificationModifyType, LoanModificationWithdrawStatus } from '@/gql/graphql';
import { useWithdrawDiffAmountToUserAccountMutation } from '@/gql/mutation/verification/loanModifyRequest/withdraw.generated';
import { useGetBankAccountsQuery } from '@/gql/query/bankAccount/bankAccounts.generated';
import { useGetLoanModificationQuery } from '@/gql/query/loan_modification/loan_modification.generated';
import { formatGidToInt, formatMoney } from '@/utils/helper';
import { formatNumberWithSeparator } from '@/utils/helper/formatNumber';
import { required } from '@/utils/rules';

interface RequestConfirmModalProps {
  gridRef: React.RefObject<GraphGrid>;
  close: () => void;
  data?: LoanModification;
  visible: boolean;
}

const FreshPackMerchantID = 1939;
const LongLoanType = 'Loan::Loan::Long';

export default function WithDiffAmountModal({ gridRef, close, data, visible }: RequestConfirmModalProps) {
  const [tabKey, setTabKey] = useState('1');
  const {
    data: loanModificationData,
    loading: fetchingLoanModification,
    refetch: refetchLoanModification,
    error: loanModifyLoadError,
  } = useGetLoanModificationQuery({ variables: { id: data?.id! }, skip: !data });

  const [bankAccountId, setBankAccountId] = useState<string>();
  const {
    data: bankAccountsData,
    loading: bankAccountsLoading,
    refetch: refetchBankAccounts,
  } = useGetBankAccountsQuery({
    variables: {
      filter: {
        ownerId: {
          eq: data?.userId,
        },
        ownerType: { eq: 'User' },
      },
    },
    skip: !data,
  });

  const loanModification =
    loanModificationData?.loanModification?.__typename === 'LoanModification'
      ? loanModificationData?.loanModification
      : undefined;

  const loan = loanModification?.loan;

  if (loanModifyLoadError) {
    notification.open({ type: 'error', message: t`Error`, description: loanModifyLoadError.message });
    close();
  }

  const [withdrawForm] = Form.useForm();
  const [accountCreateForm] = Form.useForm();

  const [withDrawToUser, { loading: withDrawLoading }] = useWithdrawDiffAmountToUserAccountMutation();

  async function withdrawDiffAmount() {
    if (loanModification?.diffAmount! <= 0) {
      return notification.open({ type: 'error', message: t`Error`, description: t`No amount to withdraw to user` });
    }

    if (!bankAccountId) {
      return notification.open({ type: 'error', message: t`Error`, description: t`Please select a bank account` });
    }

    try {
      const result = await withDrawToUser({
        variables: {
          input: {
            modificationId: loanModification?.id!,
            userBankAccountId: bankAccountId,
          },
        },
      });

      const bankTransfer = result?.data?.loanWithdraw?.__typename === 'BankTransfer' ? result.data.loanWithdraw : undefined;

      if (bankTransfer) {
        if (bankTransfer.status === BankTransferStatus.Pending) {
          notification.open({
            duration: 0,
            type: 'info',
            message: 'Гүйлгээ хүлээгдэж байна',
            description: `${bankTransfer.amount} дүнг ${bankTransfer.accountName} хэрэглэгчийн ${bankTransfer.accountNumber} данс руу шилжүүлэх гүйлгээ хүлээгдэж байна. Гүйлгээний дугаар: ${bankTransfer.number}`,
          });
        }

        if (bankTransfer.status === BankTransferStatus.Sent) {
          notification.open({
            duration: 0,
            type: 'success',
            message: 'Хэсэг хугацааны дараа шилжүүлгийн төлөв шинэчлэгдэх болно, дансны хуулгаас давхар баталгаажуулалт хийнэ үү',
            description: `${bankTransfer.amount} дүнг ${bankTransfer.accountName} хэрэглэгчийн ${bankTransfer.accountNumber} данс руу шилжүүлсэн гүйлгээ байна. Гүйлгээний дугаар: ${bankTransfer.number}`,
          });
        }

        if (bankTransfer.status === BankTransferStatus.Failed) {
          notification.open({
            duration: 0,
            type: 'error',
            message: 'Гүйлгээ амжилтгүй, дансны хуулгаас давхар баталгаажуулалт хийнэ үү, гарсан байх эрсдэлтэй',
            description: `${bankTransfer.amount} дүнгээр, дансны нэр, дугаар ${bankTransfer.accountName} ${bankTransfer.accountNumber}. Гүйлгээний дугаар: ${bankTransfer.number}`,
          });
        }

        gridRef.current?.api.refreshServerSide();
        close();
      }
    } catch (e: any) {
      notification.open({ type: 'error', message: t`Error`, description: e.message });
    }
  }

  const selectBankForm = (
    <>
      <p className="mb-4 flex items-center gap-2">
        <span>
          {t`Transfer to:`} {loanModification?.user?.fullName}
        </span>
        <Button size="small" onClick={() => refetchBankAccounts()}>
          <SlRefresh />
        </Button>
      </p>
      <Form form={withdrawForm} preserve={true} layout="vertical">
        <Form.Item name="bankAccountId" rules={[required]} label={t`Select user bank account`}>
          <Select
            placeholder={t`Select a bank account`}
            className="w-full"
            prefix={<MdAccountBalance />}
            value={bankAccountId}
            loading={bankAccountsLoading}
            onChange={(v) => setBankAccountId(v)}
            options={bankAccountsData?.bankAccounts.nodes.map((b) => ({
              label: `${b.bank.name} - ${b.number} - ${b.name}`,
              value: b.id,
            }))}
          />
        </Form.Item>
      </Form>
    </>
  );

  const bankTransferList = (
    <>
      <p className="mb-4 flex items-center gap-2">
        <span>Банкны гүйлгээнүүд: {loanModification?.user?.fullName}</span>
        <Button size="small" onClick={() => refetchLoanModification()}>
          <SlRefresh />
        </Button>
      </p>
      <AgGridSimple
        columnDefs={[
          {
            headerName: 'Банк',
            field: 'bankCode',
            filter: false,
            suppressHeaderMenuButton: true,
            flex: 1,
            minWidth: 100,
            maxWidth: 150,
          },
          {
            headerName: 'Данс',
            field: 'accountNumber',
            sortable: true,
            filter: true,
            resizable: true,
            flex: 1,
            minWidth: 160,
            maxWidth: 200,
          },
          {
            headerName: 'Эзэмшигч',
            field: 'accountName',
            sortable: true,
            filter: true,
            resizable: true,
            flex: 1,
            minWidth: 250,
            maxWidth: 300,
          },
          {
            headerName: 'Дүн',
            field: 'amount',
            sortable: true,
            filter: true,
            resizable: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 200,
            valueFormatter: ({ value }) => formatMoney(value),
          },
          {
            headerName: 'Төлөв',
            field: 'status',
            sortable: true,
            filter: true,
            resizable: true,
            flex: 1,
            minWidth: 150,
            maxWidth: 180,
            cellRenderer: ({ value }: { value: BankTransferStatus }) => RenderStatusAsTag(value),
          },
          {
            headerName: 'Утга',
            field: 'description',
            sortable: true,
            filter: true,
            resizable: true,
            flex: 1,
            minWidth: 300,
            maxWidth: 600,
          },
        ]}
        rowData={loanModification?.bankTransfers.nodes}
        domLayout="autoHeight"
        styleHeight="800"
      />
    </>
  );

  return (
    <Modal
      closable={true}
      onCancel={close}
      loading={fetchingLoanModification}
      open={visible}
      destroyOnClose={false}
      width={1200}
      confirmLoading={withDrawLoading}
      footer={[
        <Button key="back" onClick={close}>
          {loanModification?.diffAmount! <= 0 ? t`Close` : t`Cancel`}
        </Button>,
        <Button
          key="transfer"
          type="primary"
          className={`${
            loanModification?.diffAmount! <= 0 ||
            bankAccountId === undefined ||
            tabKey !== '1' ||
            formatGidToInt(loanModification?.merchantId!) === FreshPackMerchantID ||
            loan?.type === LongLoanType
              ? 'hidden'
              : ''
          }`}
          loading={withDrawLoading}
          onClick={withdrawDiffAmount}
        >
          {t`Transfer to user`}
        </Button>,
      ]}
    >
      <h1 className="text-center text-title-md text-black">{t`Transfer paid amount to user`}</h1>
      <p className="my-4 text-center">
        {t`Request type`}: {RenderTypeAsTagForGrid(loanModification?.modifyType as LoanModificationModifyType)}
      </p>

      <p
        className={`my-4 text-center text-danger ${loanModification?.merchantId && formatGidToInt(loanModification?.merchantId) === FreshPackMerchantID ? '' : 'hidden'}`}
      >
        Freshpack merchant-ийн буцаалтыг хэрэлэгч рүү шилжүүлэхгүй. Freshpack хэрэглэгч рүү буцаадаг тул давхардал үүснэ!
      </p>

      <p className={`my-4 text-center text-danger ${loan?.type === LongLoanType ? '' : 'hidden'}`}>
        Хас уртаарын хүсэлтийг хэрэглэгч рүү шилжүүлэхгүй. Хастай учраа олох!
      </p>

      <div className={`grid ${loanModification?.diffAmount! <= 0 ? 'grid-cols-2' : 'grid-cols-5'} gap-6`}>
        <div className="col-span-2 grid grid-cols-2 gap-2 rounded bg-gray-3 p-4 shadow-2">
          <p>{t`Purchase id`}</p>
          <p>{loan?.number}</p>

          <p>{t`Merchant`}</p>
          <p>{loanModification?.merchant?.name}</p>

          <p>{t`Store`}</p>
          <p>{loanModification?.store?.name}</p>

          <p>{t`Purchase status`}</p>
          <p>{RenderStatusAsTagForGrid(loan?.status!)}</p>

          <p>{t`Phone number`}</p>
          <p>{formatNumberWithSeparator(loanModification?.user?.phone, 4, ' ')}</p>

          <p className="font-bold">{t`Product`}</p>
          <p className="font-bold">{loan?.product?.name}</p>

          <p>{t`Loan amount`}</p>
          <p>{formatMoney(loan?.amount)}</p>

          <p>{t`Previous amount`}</p>
          <p>{formatMoney(loanModification?.verification.preferences.loan_amount)}</p>

          <p>{t`Requested date`}</p>
          <p>{dayjs(loanModification?.createdAt).format('YYYY-MM-DD HH:mm:ss')}</p>

          <p>{t`Transfer status`}</p>
          <p>{RenderWithdrawStatusForGrid(loanModification?.withdrawStatus as LoanModificationWithdrawStatus)}</p>

          <p className="font-bold text-black-2">Хэрэглэгчийн мөнгөн хэтэвчинд буй боломжит дүн</p>
          <p className="font-bold text-success">{formatMoney(loanModification?.user?.fiatWallet?.availableAmount)}</p>

          <p className="font-bold text-black-2">{t`Amount to transfer`}</p>
          <p className="font-bold text-danger">{formatMoney(loanModification?.diffAmount)}</p>
        </div>

        <div className={`${data?.diffAmount! <= 0 ? 'hidden' : 'col-span-3'}`}>
          <Tabs
            onChange={(activeTabKey: string) => {
              setTabKey(activeTabKey);
            }}
            defaultActiveKey="1"
            items={[
              {
                key: '1',
                label: (
                  <span className="flex flex-row items-center gap-1">
                    <GrCheckboxSelected /> {t`Select bank account`}
                  </span>
                ),
                children: selectBankForm,
              },
              {
                key: '2',
                label: (
                  <span className="flex flex-row items-center gap-1">
                    <FaMoneyBillTransfer /> Гүйлгээний жагсаалт
                  </span>
                ),
                children: bankTransferList,
              },
              {
                key: '3',
                label: (
                  <span className="flex flex-row items-center gap-1">
                    <RiBankFill /> {t`Create bank account`}
                  </span>
                ),
                children: <CreateBankAccount form={accountCreateForm} userId={data?.userId} fullName={data?.user?.fullName} />,
              },
            ]}
          />
        </div>
      </div>
    </Modal>
  );
}
