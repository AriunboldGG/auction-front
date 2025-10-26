export type Maybe<T> = T;
export type InputMaybe<T> = T;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  ISO8601Date: { input: any; output: any };
  ISO8601DateTime: { input: any; output: any };
  JSON: { input: any; output: any };
  Upload: { input: any; output: any };
};

export type BaseModelInterface = {
  createdAt: Scalars['ISO8601DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['ISO8601DateTime']['output'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type TransactionSourceUnion = Account | User;

export type Account = BaseModelInterface &
  Node & {
    __typename?: 'Account';
    bank: Bank;
    bankId: Scalars['ID']['output'];
    createdAt: Scalars['ISO8601DateTime']['output'];
    currency?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    isActive?: Maybe<Scalars['Boolean']['output']>;
    isConfirm?: Maybe<Scalars['Boolean']['output']>;
    isDefault?: Maybe<Scalars['Boolean']['output']>;
    name: Scalars['String']['output'];
    number: Scalars['String']['output'];
    owner: User;
    ownerId: Scalars['ID']['output'];
    ownerType: Scalars['String']['output'];
    position?: Maybe<Scalars['Int']['output']>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type AccountConnection = {
  __typename?: 'AccountConnection';
  edges: Array<AccountEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Account>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type AccountConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type AccountConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type AccountEdge = {
  __typename?: 'AccountEdge';
  cursor: Scalars['String']['output'];
  node: Account;
};

export type Bank = BaseModelInterface &
  Node & {
    __typename?: 'Bank';
    code: Scalars['String']['output'];
    createdAt: Scalars['ISO8601DateTime']['output'];
    icon?: Maybe<Image>;
    id: Scalars['ID']['output'];
    isActive: Scalars['Boolean']['output'];
    name: Scalars['String']['output'];
    preferences?: Maybe<Scalars['JSON']['output']>;
    swiftCode?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type BankConnection = {
  __typename?: 'BankConnection';
  edges: Array<BankEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Bank>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type BankConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type BankConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type BankEdge = {
  __typename?: 'BankEdge';
  cursor: Scalars['String']['output'];
  node: Bank;
};

export type BankTransaction = BaseModelInterface &
  Node & {
    __typename?: 'BankTransaction';
    account?: Maybe<Scalars['String']['output']>;
    amount?: Maybe<Scalars['Float']['output']>;
    cgw?: Maybe<Cgw>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    customDescription?: Maybe<Scalars['String']['output']>;
    customerAccount?: Maybe<Scalars['String']['output']>;
    customerBank?: Maybe<Scalars['String']['output']>;
    customerName?: Maybe<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    isCaptured?: Maybe<Scalars['Boolean']['output']>;
    isCredit: Scalars['Boolean']['output'];
    number?: Maybe<Scalars['String']['output']>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    ref?: Maybe<Scalars['String']['output']>;
    target?: Maybe<Node>;
    targetId?: Maybe<Scalars['ID']['output']>;
    targetType?: Maybe<Scalars['String']['output']>;
    transactionDate?: Maybe<Scalars['ISO8601DateTime']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type BankTransactionConnection = {
  __typename?: 'BankTransactionConnection';
  edges: Array<BankTransactionEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<BankTransaction>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type BankTransactionConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type BankTransactionConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type BankTransactionEdge = {
  __typename?: 'BankTransactionEdge';
  cursor: Scalars['String']['output'];
  node: BankTransaction;
};

export type BankTransfer = BaseModelInterface &
  Node & {
    __typename?: 'BankTransfer';
    accountName?: Maybe<Scalars['String']['output']>;
    accountNumber?: Maybe<Scalars['String']['output']>;
    amount?: Maybe<Scalars['Float']['output']>;
    bankCode?: Maybe<Scalars['String']['output']>;
    cgw?: Maybe<Cgw>;
    cgwId?: Maybe<Scalars['ID']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    currency?: Maybe<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    number: Scalars['String']['output'];
    preferences?: Maybe<Scalars['JSON']['output']>;
    response?: Maybe<Scalars['JSON']['output']>;
    status?: Maybe<BankTransferStatus | `${BankTransferStatus}`>;
    targetId?: Maybe<Scalars['Int']['output']>;
    targetType?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type BankTransferConnection = {
  __typename?: 'BankTransferConnection';
  edges: Array<BankTransferEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<BankTransfer>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type BankTransferConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type BankTransferConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type BankTransferEdge = {
  __typename?: 'BankTransferEdge';
  cursor: Scalars['String']['output'];
  node: BankTransfer;
};

export type Blob = {
  __typename?: 'Blob';
  byteSize?: Maybe<Scalars['Int']['output']>;
  checkSum?: Maybe<Scalars['String']['output']>;
  contentType?: Maybe<Scalars['String']['output']>;
  filename?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  serviceName?: Maybe<Scalars['String']['output']>;
};

export type Category = BaseModelInterface &
  Node & {
    __typename?: 'Category';
    createdAt: Scalars['ISO8601DateTime']['output'];
    id: Scalars['ID']['output'];
    name: Scalars['String']['output'];
    orderIdx: Scalars['Int']['output'];
    slug: Scalars['String']['output'];
    status: Scalars['Boolean']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type CategoryConnection = {
  __typename?: 'CategoryConnection';
  edges: Array<CategoryEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Category>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type CategoryConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type CategoryConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type CategoryEdge = {
  __typename?: 'CategoryEdge';
  cursor: Scalars['String']['output'];
  node: Category;
};

export type Cgw = BaseModelInterface &
  Node & {
    __typename?: 'Cgw';
    balance?: Maybe<Scalars['Float']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    id: Scalars['ID']['output'];
    isCredit: Scalars['Boolean']['output'];
    minBalance?: Maybe<Scalars['Float']['output']>;
    name: Scalars['String']['output'];
    preferences?: Maybe<Scalars['JSON']['output']>;
    status: BankCgwStatus | `${BankCgwStatus}`;
    transferAccount?: Maybe<Scalars['String']['output']>;
    transferPassword?: Maybe<Scalars['String']['output']>;
    transferUsername?: Maybe<Scalars['String']['output']>;
    type: Scalars['String']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type CgwConnection = {
  __typename?: 'CgwConnection';
  edges: Array<CgwEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Cgw>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type CgwConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type CgwConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type CgwEdge = {
  __typename?: 'CgwEdge';
  cursor: Scalars['String']['output'];
  node: Cgw;
};

export type ConfirmableToken = BaseModelInterface &
  Node & {
    __typename?: 'ConfirmableToken';
    appScreen?: Maybe<Scalars['String']['output']>;
    attempts: Scalars['Int']['output'];
    confirmable?: Maybe<Node>;
    confirmedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    expireAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    expired: Scalars['Boolean']['output'];
    generatedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    id: Scalars['ID']['output'];
    key: Scalars['String']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type Email = BaseModelInterface &
  Node & {
    __typename?: 'Email';
    confirmed: Scalars['Boolean']['output'];
    confirmedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    email: Scalars['String']['output'];
    id: Scalars['ID']['output'];
    isDefault: Scalars['Boolean']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
    userId?: Maybe<Scalars['ID']['output']>;
  };

export type Image = {
  __typename?: 'Image';
  attachmentContentType?: Maybe<Scalars['String']['output']>;
  attachmentFileName?: Maybe<Scalars['String']['output']>;
  attachmentFileSize?: Maybe<Scalars['Float']['output']>;
  attachmentId?: Maybe<Scalars['ID']['output']>;
  blob?: Maybe<Blob>;
  createdAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  signedId?: Maybe<Scalars['ID']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type ImageAttachmentFileSizeArgs = {
  unit?: InputMaybe<Scalars['String']['input']>;
};

export type ImageUrlArgs = {
  crop?: InputMaybe<Array<Scalars['Int']['input']>>;
  format?: InputMaybe<Scalars['String']['input']>;
  quality?: InputMaybe<Scalars['Int']['input']>;
  resizeAndPad?: InputMaybe<Array<Scalars['Int']['input']>>;
  resizeToFill?: InputMaybe<Array<Scalars['Int']['input']>>;
  resizeToFit?: InputMaybe<Array<Scalars['Int']['input']>>;
  resizeToLimit?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type JobStatus = BaseModelInterface &
  Node & {
    __typename?: 'JobStatus';
    arguments?: Maybe<Scalars['JSON']['output']>;
    at?: Maybe<Scalars['Int']['output']>;
    completedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    errorMessage?: Maybe<Scalars['String']['output']>;
    file?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    jobId?: Maybe<Scalars['String']['output']>;
    jobType?: Maybe<Scalars['String']['output']>;
    merchantId?: Maybe<Scalars['ID']['output']>;
    message?: Maybe<Scalars['String']['output']>;
    percentComplete?: Maybe<Scalars['Int']['output']>;
    result?: Maybe<Scalars['JSON']['output']>;
    startedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    status: Scalars['String']['output'];
    storeId?: Maybe<Scalars['ID']['output']>;
    total?: Maybe<Scalars['Int']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
    userId?: Maybe<Scalars['ID']['output']>;
  };

export type JobStatusConnection = {
  __typename?: 'JobStatusConnection';
  edges: Array<JobStatusEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<JobStatus>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type JobStatusConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type JobStatusConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type JobStatusEdge = {
  __typename?: 'JobStatusEdge';
  cursor: Scalars['String']['output'];
  node: JobStatus;
};

export type MetricResponse = {
  __typename?: 'MetricResponse';
  label: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  assignBankTransaction?: Maybe<BankTransaction>;
  assignPayment?: Maybe<Payment>;
  authorizeWalletWithdraw?: Maybe<Scalars['Boolean']['output']>;
  bankAccountCreate?: Maybe<Account>;
  bankAccountDeactivate?: Maybe<Account>;
  bankAccountDestroy?: Maybe<Scalars['Boolean']['output']>;
  bankAccountMakeDefault?: Maybe<Account>;
  bankAccountUpdate?: Maybe<Account>;
  bankCgwCreate?: Maybe<Cgw>;
  bankCgwStatements?: Maybe<Array<BankTransaction>>;
  bankCgwUpdate?: Maybe<Cgw>;
  bankTransactionCaptureManual?: Maybe<BankTransaction>;
  bankTransactionMock?: Maybe<Scalars['JSON']['output']>;
  bankTransferResend?: Maybe<BankTransfer>;
  bankUpdate?: Maybe<Bank>;
  checkAccountName?: Maybe<Scalars['String']['output']>;
  confirmableConfirm?: Maybe<Scalars['ID']['output']>;
  confirmableResend?: Maybe<Scalars['ID']['output']>;
  create?: Maybe<Category>;
  cronCreate?: Maybe<Scalars['Boolean']['output']>;
  destroy?: Maybe<Scalars['Boolean']['output']>;
  emailRegister: Scalars['ID']['output'];
  generateCheckSum?: Maybe<Scalars['String']['output']>;
  generateLoanReport?: Maybe<JobStatus>;
  mobileRegister: Scalars['ID']['output'];
  passwordChange?: Maybe<User>;
  passwordCheck?: Maybe<Scalars['Boolean']['output']>;
  passwordForget?: Maybe<Scalars['ID']['output']>;
  passwordRegister: Scalars['ID']['output'];
  passwordReset?: Maybe<Scalars['ID']['output']>;
  paymentMethodCreate?: Maybe<PaymentMethod>;
  paymentMethodUpdate?: Maybe<PaymentMethod>;
  paymentPaymentCapture?: Maybe<Payment>;
  paymentPaymentCreate?: Maybe<Payment>;
  update?: Maybe<Category>;
  userChangeState?: Maybe<User>;
  userCreate?: Maybe<Scalars['ID']['output']>;
  userDelete?: Maybe<User>;
  userDisable?: Maybe<User>;
  userFindByPhone?: Maybe<User>;
  userUpdate?: Maybe<User>;
  walletTransactionChange?: Maybe<Transaction>;
  withdraw?: Maybe<Transaction>;
};

export type MutationAssignBankTransactionArgs = {
  input: AssignBankTransactionInput;
};

export type MutationAssignPaymentArgs = {
  input: AssignPaymentInput;
};

export type MutationAuthorizeWalletWithdrawArgs = {
  input: AuthorizeWalletWithdrawInput;
};

export type MutationBankAccountCreateArgs = {
  input: BankAccountCreateInput;
};

export type MutationBankAccountDeactivateArgs = {
  input: BankAccountDeactivateInput;
};

export type MutationBankAccountDestroyArgs = {
  input: BankAccountDestroyInput;
};

export type MutationBankAccountMakeDefaultArgs = {
  input: BankAccountMakeDefaultInput;
};

export type MutationBankAccountUpdateArgs = {
  input: BankAccountUpdateInput;
};

export type MutationBankCgwCreateArgs = {
  input: BankCgwCreateInput;
};

export type MutationBankCgwStatementsArgs = {
  input: BankCgwStatementsInput;
};

export type MutationBankCgwUpdateArgs = {
  input: BankCgwUpdateInput;
};

export type MutationBankTransactionCaptureManualArgs = {
  input: BankTransactionCaptureManualInput;
};

export type MutationBankTransactionMockArgs = {
  input: BankTransactionMockInput;
};

export type MutationBankTransferResendArgs = {
  input: BankTransferResendInput;
};

export type MutationBankUpdateArgs = {
  input: BankUpdateInput;
};

export type MutationCheckAccountNameArgs = {
  input: CheckAccountNameInput;
};

export type MutationConfirmableConfirmArgs = {
  input: ConfirmableConfirmInput;
};

export type MutationConfirmableResendArgs = {
  input: ConfirmableResendInput;
};

export type MutationCreateArgs = {
  input: CreateInput;
};

export type MutationCronCreateArgs = {
  input: CronCreateInput;
};

export type MutationDestroyArgs = {
  input: DestroyInput;
};

export type MutationEmailRegisterArgs = {
  input: EmailRegisterInput;
};

export type MutationGenerateCheckSumArgs = {
  input: GenerateCheckSumInput;
};

export type MutationGenerateLoanReportArgs = {
  input: GenerateLoanReportInput;
};

export type MutationMobileRegisterArgs = {
  input: MobileRegisterInput;
};

export type MutationPasswordChangeArgs = {
  input: PasswordChangeInput;
};

export type MutationPasswordCheckArgs = {
  input: PasswordCheckInput;
};

export type MutationPasswordForgetArgs = {
  input: PasswordForgetInput;
};

export type MutationPasswordRegisterArgs = {
  input: PasswordRegisterInput;
};

export type MutationPasswordResetArgs = {
  input: PasswordResetInput;
};

export type MutationPaymentMethodCreateArgs = {
  input: PaymentMethodCreateInput;
};

export type MutationPaymentMethodUpdateArgs = {
  input: PaymentMethodUpdateInput;
};

export type MutationPaymentPaymentCaptureArgs = {
  input: PaymentPaymentCaptureInput;
};

export type MutationPaymentPaymentCreateArgs = {
  input: PaymentPaymentCreateInput;
};

export type MutationUpdateArgs = {
  input: UpdateInput;
};

export type MutationUserChangeStateArgs = {
  input: UserChangeStateInput;
};

export type MutationUserCreateArgs = {
  input: UserCreateInput;
};

export type MutationUserDeleteArgs = {
  input: UserDeleteInput;
};

export type MutationUserDisableArgs = {
  input: UserDisableInput;
};

export type MutationUserFindByPhoneArgs = {
  input: UserFindByPhoneInput;
};

export type MutationUserUpdateArgs = {
  input: UserUpdateInput;
};

export type MutationWalletTransactionChangeArgs = {
  input: WalletTransactionChangeInput;
};

export type MutationWithdrawArgs = {
  input: WithdrawInput;
};

export type Notification = BaseModelInterface &
  Node & {
    __typename?: 'Notification';
    appUrl?: Maybe<Scalars['String']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    data?: Maybe<Scalars['JSON']['output']>;
    eventId?: Maybe<Scalars['ID']['output']>;
    id: Scalars['ID']['output'];
    message?: Maybe<Scalars['String']['output']>;
    readAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    recipientId?: Maybe<Scalars['ID']['output']>;
    recipientType?: Maybe<Scalars['String']['output']>;
    recordId?: Maybe<Scalars['ID']['output']>;
    recordType?: Maybe<Scalars['String']['output']>;
    seenAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    title?: Maybe<Scalars['String']['output']>;
    type?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
    webUrl?: Maybe<Scalars['String']['output']>;
  };

export type NotificationConnection = {
  __typename?: 'NotificationConnection';
  edges: Array<NotificationEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Notification>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type NotificationConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type NotificationConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type NotificationEdge = {
  __typename?: 'NotificationEdge';
  cursor: Scalars['String']['output'];
  node: Notification;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type Payment = BaseModelInterface &
  Node & {
    __typename?: 'Payment';
    amount?: Maybe<Scalars['Float']['output']>;
    captured: Scalars['Boolean']['output'];
    createdAt: Scalars['ISO8601DateTime']['output'];
    cvvResponseMessage?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    method?: Maybe<PaymentMethod>;
    methodFee?: Maybe<Scalars['Float']['output']>;
    methodId?: Maybe<Scalars['ID']['output']>;
    number?: Maybe<Scalars['String']['output']>;
    ownerId?: Maybe<Scalars['ID']['output']>;
    ownerType?: Maybe<Scalars['String']['output']>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    remoteResponse?: Maybe<Scalars['JSON']['output']>;
    source?: Maybe<PaymentSource>;
    sourceId?: Maybe<Scalars['ID']['output']>;
    state?: Maybe<PaymentState | `${PaymentState}`>;
    targetId?: Maybe<Scalars['ID']['output']>;
    targetType?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type PaymentConnection = {
  __typename?: 'PaymentConnection';
  edges: Array<PaymentEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Payment>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PaymentConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type PaymentConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type PaymentEdge = {
  __typename?: 'PaymentEdge';
  cursor: Scalars['String']['output'];
  node: Payment;
};

export type PaymentMethod = BaseModelInterface &
  Node & {
    __typename?: 'PaymentMethod';
    createdAt: Scalars['ISO8601DateTime']['output'];
    currency?: Maybe<Scalars['String']['output']>;
    description?: Maybe<Scalars['String']['output']>;
    feeAmount?: Maybe<Scalars['Float']['output']>;
    feeType?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    image?: Maybe<Image>;
    name: Scalars['String']['output'];
    preferences?: Maybe<Scalars['JSON']['output']>;
    status: MethodStatus | `${MethodStatus}`;
    type: Scalars['String']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type PaymentMethodConnection = {
  __typename?: 'PaymentMethodConnection';
  edges: Array<PaymentMethodEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<PaymentMethod>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PaymentMethodConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type PaymentMethodConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type PaymentMethodEdge = {
  __typename?: 'PaymentMethodEdge';
  cursor: Scalars['String']['output'];
  node: PaymentMethod;
};

export type PaymentSource = BaseModelInterface &
  Node & {
    __typename?: 'PaymentSource';
    createdAt: Scalars['ISO8601DateTime']['output'];
    customerProfileId?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    idx?: Maybe<Scalars['String']['output']>;
    idx2?: Maybe<Scalars['String']['output']>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    qrData?: Maybe<Scalars['String']['output']>;
    type?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
    user: User;
    userId: Scalars['ID']['output'];
  };

export type PaymentSourceConnection = {
  __typename?: 'PaymentSourceConnection';
  edges: Array<PaymentSourceEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<PaymentSource>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PaymentSourceConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type PaymentSourceConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type PaymentSourceEdge = {
  __typename?: 'PaymentSourceEdge';
  cursor: Scalars['String']['output'];
  node: PaymentSource;
};

export type Phone = BaseModelInterface &
  Node & {
    __typename?: 'Phone';
    carrier?: Maybe<Scalars['String']['output']>;
    confirmed: Scalars['Boolean']['output'];
    confirmedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    id: Scalars['ID']['output'];
    isDefault: Scalars['Boolean']['output'];
    phone: Scalars['String']['output'];
    updatedAt: Scalars['ISO8601DateTime']['output'];
    userId?: Maybe<Scalars['ID']['output']>;
  };

export type PhoneConnection = {
  __typename?: 'PhoneConnection';
  edges: Array<PhoneEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Phone>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PhoneConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type PhoneConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type PhoneEdge = {
  __typename?: 'PhoneEdge';
  cursor: Scalars['String']['output'];
  node: Phone;
};

export type Query = {
  __typename?: 'Query';
  bankAccounts: AccountConnection;
  bankAccountsSearch: AccountConnection;
  bankTransactions: BankTransactionConnection;
  bankTransfers: BankTransferConnection;
  banks: BankConnection;
  categories: CategoryConnection;
  cgws: CgwConnection;
  confirmation?: Maybe<ConfirmableToken>;
  confirmationToken?: Maybe<ConfirmableToken>;
  jobLogs: JobStatusConnection;
  me?: Maybe<User>;
  node?: Maybe<Node>;
  nodes?: Maybe<Array<Node>>;
  notifications?: Maybe<NotificationConnection>;
  paymentMethods: PaymentMethodConnection;
  paymentPayments: PaymentConnection;
  paymentSources: PaymentSourceConnection;
  phones: PhoneConnection;
  users: UserConnection;
  vatPayerInfo?: Maybe<Scalars['JSON']['output']>;
  walletTransactions: TransactionConnection;
  wallets: WalletConnection;
};

export type QueryBankAccountsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryBankAccountsSearchArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryBankTransactionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankTransactionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryBankTransfersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankTransferFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryBanksArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CategoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryCgwsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CgwFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryConfirmationArgs = {
  id: Scalars['ID']['input'];
};

export type QueryConfirmationTokenArgs = {
  token: Scalars['String']['input'];
};

export type QueryJobLogsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JobStatusFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};

export type QueryNodesArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type QueryNotificationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryPaymentMethodsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentMethodFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryPaymentPaymentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentPaymentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryPaymentSourcesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentSourceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryPhonesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PhoneFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<UserFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryVatPayerInfoArgs = {
  registerNumber: Scalars['String']['input'];
};

export type QueryWalletTransactionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WalletTransactionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type QueryWalletsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WalletFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type Transaction = BaseModelInterface &
  Node & {
    __typename?: 'Transaction';
    amount?: Maybe<Scalars['Float']['output']>;
    authorizedById?: Maybe<Scalars['ID']['output']>;
    balance?: Maybe<Scalars['Float']['output']>;
    category?: Maybe<TransactionCategory | `${TransactionCategory}`>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    description?: Maybe<Scalars['String']['output']>;
    due?: Maybe<Scalars['ISO8601DateTime']['output']>;
    dueDate?: Maybe<Scalars['ISO8601DateTime']['output']>;
    icon?: Maybe<Image>;
    id: Scalars['ID']['output'];
    image?: Maybe<Image>;
    merchantFee?: Maybe<Scalars['Float']['output']>;
    number: Scalars['String']['output'];
    preferences?: Maybe<Scalars['JSON']['output']>;
    relatedAccount?: Maybe<Scalars['String']['output']>;
    relatedAccountName?: Maybe<Scalars['String']['output']>;
    relatedBank?: Maybe<Scalars['String']['output']>;
    sales: TransactionConnection;
    source?: Maybe<TransactionSourceUnion>;
    sourceId?: Maybe<Scalars['ID']['output']>;
    sourceType?: Maybe<Scalars['String']['output']>;
    status: TransactionStatus | `${TransactionStatus}`;
    transactionAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    transactionFee?: Maybe<Scalars['Float']['output']>;
    typeCode?: Maybe<WalletTransactionTypeCode | `${WalletTransactionTypeCode}`>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
    user?: Maybe<User>;
    wallet: Wallet;
    walletId: Scalars['ID']['output'];
    withdrawalTransaction?: Maybe<Transaction>;
    withdrawalTransactionId?: Maybe<Scalars['ID']['output']>;
  };

export type TransactionSalesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WalletTransactionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type TransactionConnection = {
  __typename?: 'TransactionConnection';
  edges: Array<TransactionEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Transaction>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type TransactionConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type TransactionConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type TransactionEdge = {
  __typename?: 'TransactionEdge';
  cursor: Scalars['String']['output'];
  node: Transaction;
};

export type User = BaseModelInterface &
  Node & {
    __typename?: 'User';
    avatar?: Maybe<Image>;
    bankAccount?: Maybe<Account>;
    bankAccounts?: Maybe<Array<Account>>;
    banks?: Maybe<Array<Bank>>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    currentSignInAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    currentSignInIp?: Maybe<Scalars['String']['output']>;
    email?: Maybe<Scalars['String']['output']>;
    emailConfirmed?: Maybe<Scalars['Boolean']['output']>;
    failedAttempts?: Maybe<Scalars['Int']['output']>;
    firstName?: Maybe<Scalars['String']['output']>;
    fullName?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    lastName?: Maybe<Scalars['String']['output']>;
    lastSignInAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    lastSignInIp?: Maybe<Scalars['String']['output']>;
    location?: Maybe<Scalars['String']['output']>;
    lockedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    notifications?: Maybe<NotificationConnection>;
    phone?: Maybe<Scalars['String']['output']>;
    phoneConfirmed?: Maybe<Scalars['Boolean']['output']>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    rememberCreatedAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    role?: Maybe<Role | `${Role}`>;
    signInCount?: Maybe<Scalars['Int']['output']>;
    status?: Maybe<Status | `${Status}`>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
    userEmails: Array<Email>;
    userPhones: Array<Phone>;
    username?: Maybe<Scalars['String']['output']>;
    wallet?: Maybe<Wallet>;
    walletTransactions: TransactionConnection;
  };

export type UserNotificationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type UserWalletTransactionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WalletTransactionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type UserConnection = {
  __typename?: 'UserConnection';
  edges: Array<UserEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<User>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type UserConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type UserConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type UserEdge = {
  __typename?: 'UserEdge';
  cursor: Scalars['String']['output'];
  node: User;
};

export type Wallet = BaseModelInterface &
  Node & {
    __typename?: 'Wallet';
    account?: Maybe<Scalars['String']['output']>;
    availableAmount?: Maybe<Scalars['Float']['output']>;
    balance?: Maybe<Scalars['Float']['output']>;
    createdAt: Scalars['ISO8601DateTime']['output'];
    currency?: Maybe<Scalars['String']['output']>;
    expiresAt?: Maybe<Scalars['ISO8601DateTime']['output']>;
    freezeAmount?: Maybe<Scalars['Float']['output']>;
    id: Scalars['ID']['output'];
    lockedAmount?: Maybe<Scalars['Float']['output']>;
    name?: Maybe<Scalars['String']['output']>;
    owner?: Maybe<Node>;
    preferences?: Maybe<Scalars['JSON']['output']>;
    startsDate?: Maybe<Scalars['ISO8601DateTime']['output']>;
    status?: Maybe<WalletStatus | `${WalletStatus}`>;
    transactions: TransactionConnection;
    type?: Maybe<Scalars['String']['output']>;
    updatedAt: Scalars['ISO8601DateTime']['output'];
  };

export type WalletTransactionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WalletTransactionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortFilter>;
};

export type WalletConnection = {
  __typename?: 'WalletConnection';
  edges: Array<WalletEdge>;
  metrics: Array<MetricResponse>;
  nodes: Array<Wallet>;
  pageInfo: PageInfo;
  sum: Scalars['Float']['output'];
  totalCount: Scalars['Int']['output'];
};

export type WalletConnectionMetricsArgs = {
  dateField: Scalars['String']['input'];
  granularity: MetricGranularity;
  sumField?: InputMaybe<Scalars['String']['input']>;
};

export type WalletConnectionSumArgs = {
  field: Scalars['String']['input'];
};

export type WalletEdge = {
  __typename?: 'WalletEdge';
  cursor: Scalars['String']['output'];
  node: Wallet;
};

export enum BankCgwStatus {
  Active = 'active',
  Failed = 'failed',
  Inactive = 'inactive',
  OutOfBalance = 'out_of_balance',
}

export enum BankTransferStatus {
  Failed = 'failed',
  Pending = 'pending',
  Sending = 'sending',
  Sent = 'sent',
}

export enum ChangeStateAction {
  ApprovedRequested = 'approved_requested',
  IdentityFailed = 'identity_failed',
  IdentitySignatureFailed = 'identity_signature_failed',
  MissingDocuments = 'missing_documents',
  Reject = 'reject',
  SignatureFailed = 'signature_failed',
  Verify = 'verify',
}

export enum MethodStatus {
  Active = 'active',
  Inactive = 'inactive',
  Test = 'test',
}

export enum MetricGranularity {
  Day = 'day',
  Hour = 'hour',
  Month = 'month',
  Week = 'week',
  Year = 'year',
}

export enum PaymentState {
  Checkout = 'checkout',
  Completed = 'completed',
  Failed = 'failed',
  Pending = 'pending',
  Processing = 'processing',
  Refunded = 'refunded',
  Void = 'void',
}

export enum ReceiveTokenChannel {
  Email = 'email',
  Phone = 'phone',
}

export enum Role {
  Admin = 'admin',
  Buyer = 'buyer',
  Seller = 'seller',
}

export enum SortDirection {
  Asc = 'asc',
  Desc = 'desc',
}

export enum Status {
  Active = 'active',
  InActive = 'in_active',
}

export enum TransactionCategory {
  Admin = 'admin',
  Deposit = 'deposit',
  Locked = 'locked',
  Unlock = 'unlock',
  Withdraw = 'withdraw',
}

export enum TransactionStatus {
  Authorized = 'authorized',
  Pending = 'pending',
  Rejected = 'rejected',
}

export enum WalletStatus {
  Active = 'active',
  Closed = 'closed',
  Locked = 'locked',
}

export enum WalletTransactionTypeCode {
  Credit = 'credit',
  Debit = 'debit',
}

export type AccountFilter = {
  bank?: InputMaybe<BankFilter>;
  bankId?: InputMaybe<IdFilter>;
  createdAt?: InputMaybe<DateFilter>;
  currency?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isConfirm?: InputMaybe<BoolFilter>;
  isDefault?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringFilter>;
  number?: InputMaybe<StringFilter>;
  ownerId?: InputMaybe<IdFilter>;
  ownerType?: InputMaybe<StringFilter>;
  position?: InputMaybe<IntFilter>;
  updatedAt?: InputMaybe<DateFilter>;
  user?: InputMaybe<UserFilter>;
};

export type BankFilter = {
  code?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  isActive?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringFilter>;
  swiftCode?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type BankTransactionFilter = {
  account?: InputMaybe<StringFilter>;
  amount?: InputMaybe<IntFilter>;
  createdAt?: InputMaybe<DateFilter>;
  customDescription?: InputMaybe<StringFilter>;
  customerAccount?: InputMaybe<StringFilter>;
  customerBank?: InputMaybe<StringFilter>;
  customerName?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  isCaptured?: InputMaybe<BoolFilter>;
  ref?: InputMaybe<StringFilter>;
  targetId?: InputMaybe<IntFilter>;
  targetType?: InputMaybe<StringFilter>;
  transactionDate?: InputMaybe<DateFilter>;
  typeCode?: InputMaybe<EnumStringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type BankTransferFilter = {
  accountName?: InputMaybe<StringFilter>;
  accountNumber?: InputMaybe<StringFilter>;
  amount?: InputMaybe<IntFilter>;
  bankCode?: InputMaybe<StringFilter>;
  cgwId?: InputMaybe<IdFilter>;
  createdAt?: InputMaybe<DateFilter>;
  currency?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  number?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  targetId?: InputMaybe<IdFilter>;
  targetType?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type BoolFilter = {
  eq?: InputMaybe<Scalars['Boolean']['input']>;
  notEq?: InputMaybe<Scalars['Boolean']['input']>;
  notNull?: InputMaybe<Scalars['Boolean']['input']>;
  null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CategoryFilter = {
  ancestry?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type CgwFilter = {
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  isCredit?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  transferAccount?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type CreateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isGlobal?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  position: Scalars['Int']['input'];
  regionId?: InputMaybe<Scalars['ID']['input']>;
};

export type DateFilter = {
  eq?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gteq?: InputMaybe<Scalars['String']['input']>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lteq?: InputMaybe<Scalars['String']['input']>;
  notEq?: InputMaybe<Scalars['String']['input']>;
  notNull?: InputMaybe<Scalars['Boolean']['input']>;
  null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type DestroyInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type EnumStringFilter = {
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  notEq?: InputMaybe<Scalars['String']['input']>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  notNull?: InputMaybe<Scalars['Boolean']['input']>;
  null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type IdFilter = {
  blank?: InputMaybe<Scalars['Boolean']['input']>;
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gteq?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lteq?: InputMaybe<Scalars['Int']['input']>;
  notEq?: InputMaybe<Scalars['ID']['input']>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
  start?: InputMaybe<Scalars['Int']['input']>;
};

export type IntFilter = {
  blank?: InputMaybe<Scalars['Boolean']['input']>;
  eq?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gteq?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lteq?: InputMaybe<Scalars['Float']['input']>;
  notEq?: InputMaybe<Scalars['Float']['input']>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
  null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type JobStatusFilter = {
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  jobId?: InputMaybe<StringFilter>;
  jobType?: InputMaybe<StringFilter>;
  status?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
  userId?: InputMaybe<IdFilter>;
};

export type PaymentMethodFilter = {
  createdAt?: InputMaybe<DateFilter>;
  currency?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  type?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type PaymentPaymentFilter = {
  amount?: InputMaybe<IntFilter>;
  captured?: InputMaybe<BoolFilter>;
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  method?: InputMaybe<PaymentMethodFilter>;
  number?: InputMaybe<StringFilter>;
  ownerId?: InputMaybe<IdFilter>;
  ownerType?: InputMaybe<StringFilter>;
  source?: InputMaybe<PaymentSourceFilter>;
  state?: InputMaybe<EnumStringFilter>;
  targetId?: InputMaybe<IdFilter>;
  targetType?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type PaymentSourceFilter = {
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  idx?: InputMaybe<StringFilter>;
  idx2?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
  user?: InputMaybe<UserFilter>;
};

export type PhoneFilter = {
  createdAt?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  phone?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type SortFilter = {
  direction?: InputMaybe<SortDirection | `${SortDirection}`>;
  field: Scalars['String']['input'];
};

export type StringFilter = {
  blank?: InputMaybe<Scalars['Boolean']['input']>;
  cont?: InputMaybe<Scalars['String']['input']>;
  end?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  notEq?: InputMaybe<Scalars['String']['input']>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  notNull?: InputMaybe<Scalars['Boolean']['input']>;
  null?: InputMaybe<Scalars['Boolean']['input']>;
  start?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isGlobal?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export type UserFilter = {
  createdAt?: InputMaybe<DateFilter>;
  email?: InputMaybe<StringFilter>;
  emailConfirmed?: InputMaybe<BoolFilter>;
  firstName?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  lastName?: InputMaybe<StringFilter>;
  lockedAt?: InputMaybe<DateFilter>;
  phone?: InputMaybe<StringFilter>;
  phoneConfirmed?: InputMaybe<BoolFilter>;
  role?: InputMaybe<EnumStringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
  username?: InputMaybe<StringFilter>;
};

export type UserUpdateInput = {
  avatar?: InputMaybe<Scalars['Upload']['input']>;
  birthday?: InputMaybe<Scalars['ISO8601Date']['input']>;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  familyName?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  middleName?: InputMaybe<Scalars['String']['input']>;
  mobile?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Role | `${Role}`>;
  status?: InputMaybe<Status | `${Status}`>;
  username?: InputMaybe<Scalars['String']['input']>;
};

export type WalletFilter = {
  availableAmount?: InputMaybe<IntFilter>;
  balance?: InputMaybe<IntFilter>;
  createdAt?: InputMaybe<DateFilter>;
  freezeAmount?: InputMaybe<IntFilter>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  ownerId?: InputMaybe<IdFilter>;
  ownerType?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  type?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
};

export type WalletTransactionFilter = {
  amount?: InputMaybe<IntFilter>;
  authorizedAt?: InputMaybe<DateFilter>;
  authorizedById?: InputMaybe<IdFilter>;
  balance?: InputMaybe<IntFilter>;
  category?: InputMaybe<EnumStringFilter>;
  createdAt?: InputMaybe<DateFilter>;
  date?: InputMaybe<DateFilter>;
  description?: InputMaybe<StringFilter>;
  dueDate?: InputMaybe<DateFilter>;
  id?: InputMaybe<IdFilter>;
  number?: InputMaybe<StringFilter>;
  sourceId?: InputMaybe<IdFilter>;
  sourceType?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumStringFilter>;
  transactionAt?: InputMaybe<DateFilter>;
  typeCode?: InputMaybe<EnumStringFilter>;
  updatedAt?: InputMaybe<DateFilter>;
  wallet?: InputMaybe<WalletFilter>;
  walletId?: InputMaybe<IdFilter>;
  walletTransactionId?: InputMaybe<IdFilter>;
  walletType?: InputMaybe<EnumStringFilter>;
};

export type WithdrawInput = {
  amount: Scalars['Float']['input'];
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  message?: InputMaybe<Scalars['String']['input']>;
};

export type AssignBankTransactionInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  targetId: Scalars['ID']['input'];
};

export type AssignPaymentInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  targetId: Scalars['ID']['input'];
};

export type AuthorizeWalletWithdrawInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  ids: Array<Scalars['ID']['input']>;
};

export type BankAccountCreateInput = {
  bankId: Scalars['ID']['input'];
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isConfirm?: InputMaybe<Scalars['Boolean']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  number: Scalars['String']['input'];
  ownerId: Scalars['ID']['input'];
  position?: InputMaybe<Scalars['Int']['input']>;
};

export type BankAccountDeactivateInput = {
  bankId: Scalars['ID']['input'];
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type BankAccountDestroyInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type BankAccountMakeDefaultInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type BankAccountUpdateInput = {
  bankId?: InputMaybe<Scalars['ID']['input']>;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isConfirm?: InputMaybe<Scalars['Boolean']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['String']['input']>;
  ownerId?: InputMaybe<Scalars['ID']['input']>;
  ownerType?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
  preferences?: InputMaybe<Scalars['JSON']['input']>;
};

export type BankCgwCreateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  isCredit?: InputMaybe<Scalars['Boolean']['input']>;
  minBalance?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  preferences?: InputMaybe<Scalars['JSON']['input']>;
  status?: InputMaybe<BankCgwStatus | `${BankCgwStatus}`>;
  transferAccount: Scalars['String']['input'];
  transferPassword: Scalars['String']['input'];
  transferUsername: Scalars['String']['input'];
  type: Scalars['String']['input'];
};

export type BankCgwStatementsInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  params?: InputMaybe<Scalars['JSON']['input']>;
};

export type BankCgwUpdateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  isCredit?: InputMaybe<Scalars['Boolean']['input']>;
  minBalance?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  preferences?: InputMaybe<Scalars['JSON']['input']>;
  status?: InputMaybe<BankCgwStatus | `${BankCgwStatus}`>;
  transferAccount?: InputMaybe<Scalars['String']['input']>;
  transferPassword?: InputMaybe<Scalars['String']['input']>;
  transferUsername?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type BankTransactionCaptureManualInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  customDescription: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};

export type BankTransactionMockInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
};

export type BankTransferResendInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type BankUpdateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['Upload']['input']>;
  id: Scalars['ID']['input'];
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  preferences?: InputMaybe<Scalars['JSON']['input']>;
  swiftCode?: InputMaybe<Scalars['String']['input']>;
};

export type CheckAccountNameInput = {
  accountNumber: Scalars['String']['input'];
  bankCode?: InputMaybe<Scalars['String']['input']>;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  ownerType?: InputMaybe<Scalars['String']['input']>;
};

export type ConfirmableConfirmInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  token: Scalars['String']['input'];
};

export type ConfirmableResendInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type CronCreateInput = {
  arguments?: InputMaybe<Scalars['JSON']['input']>;
  class: Scalars['String']['input'];
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  cron: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type EmailRegisterInput = {
  appScreen?: InputMaybe<Scalars['String']['input']>;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type GenerateCheckSumInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  data: Scalars['String']['input'];
};

export type GenerateLoanReportInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  merchantId?: InputMaybe<Scalars['ID']['input']>;
  params?: InputMaybe<Scalars['JSON']['input']>;
  storeId?: InputMaybe<Scalars['ID']['input']>;
  template?: InputMaybe<Scalars['String']['input']>;
};

export type MobileRegisterInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  phone: Scalars['String']['input'];
};

export type PasswordChangeInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  confirmPassword: Scalars['String']['input'];
  currentPassword: Scalars['String']['input'];
  id?: InputMaybe<Scalars['ID']['input']>;
  newPassword: Scalars['String']['input'];
};

export type PasswordCheckInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  currentPassword: Scalars['String']['input'];
};

export type PasswordForgetInput = {
  appScreen?: InputMaybe<Scalars['String']['input']>;
  channel: ReceiveTokenChannel | `${ReceiveTokenChannel}`;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  identify: Scalars['String']['input'];
};

export type PasswordRegisterInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  confirmPassword: Scalars['String']['input'];
  emailSid: Scalars['ID']['input'];
  locale?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  phoneSid: Scalars['ID']['input'];
};

export type PasswordResetInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  confirmPassword: Scalars['String']['input'];
  confirmationId: Scalars['ID']['input'];
  newPassword: Scalars['String']['input'];
};

export type PaymentMethodCreateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['Upload']['input']>;
  name: Scalars['String']['input'];
  preferences?: InputMaybe<Scalars['JSON']['input']>;
  status?: InputMaybe<MethodStatus | `${MethodStatus}`>;
  type: Scalars['String']['input'];
};

export type PaymentMethodUpdateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  image?: InputMaybe<Scalars['Upload']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  preferences?: InputMaybe<Scalars['JSON']['input']>;
  status?: InputMaybe<MethodStatus | `${MethodStatus}`>;
};

export type PaymentPaymentCaptureInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};

export type PaymentPaymentCreateInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  methodId: Scalars['ID']['input'];
  params?: InputMaybe<Scalars['JSON']['input']>;
  targetId: Scalars['ID']['input'];
};

export type UserChangeStateInput = {
  action: ChangeStateAction | `${ChangeStateAction}`;
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['ID']['input'];
};

export type UserCreateInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  faceIdToken?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  invitationToken: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phoneSid: Scalars['ID']['input'];
  username?: InputMaybe<Scalars['String']['input']>;
};

export type UserDeleteInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
};

export type UserDisableInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
};

export type UserFindByPhoneInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  phone: Scalars['String']['input'];
};

export type WalletTransactionChangeInput = {
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  message?: InputMaybe<Scalars['String']['input']>;
  status: TransactionStatus | `${TransactionStatus}`;
};
