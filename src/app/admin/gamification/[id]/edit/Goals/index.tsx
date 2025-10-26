import { FC } from 'react';
import { MessageDescriptor } from '@lingui/core';
import { msg, t } from '@lingui/core/macro';

import { GoalProps } from './GoalProps';
import { LoanProduct } from './LoanProduct';
import { Merchant } from './Merchant';
import { PurchaseAmount } from './PurchaseAmount';
import { PurchaseCount } from './PurchaseCount';
import { TotalAmount } from './TotalAmount';

const goalForm: Record<string, { name: MessageDescriptor; component: FC<GoalProps> } | undefined> = {
  'Gamification::Goal::PurchaseCount': {
    name: msg({ message: 'Gamification::Goal::PurchaseCount' }),
    component: PurchaseCount,
  },
  'Gamification::Goal::TotalAmount': {
    name: msg({ message: 'Gamification::Goal::TotalAmount' }),
    component: TotalAmount,
  },
  'Gamification::Goal::PurchaseAmount': {
    name: msg({ message: 'Gamification::Goal::PurchaseAmount' }),
    component: PurchaseAmount,
  },
  'Gamification::Goal::LoanProduct': {
    name: msg({ message: 'Gamification::Goal::LoanProduct' }),
    component: LoanProduct,
  },
  'Gamification::Goal::Merchant': {
    name: msg({ message: 'Gamification::Goal::Merchant' }),
    component: Merchant,
  },
};

export const GoalRepeat = () => [
  { value: 'no_repeat', label: t`No repeat` },
  { value: 'yearly', label: t`Yearly` },
  { value: 'quarterly', label: t`Quarterly` },
  { value: 'monthly', label: t`Monthly` },
  { value: 'weekly', label: t`Weekly` },
  { value: 'daily', label: t`Daily` },
  { value: 'goal', label: t`Goal` },
];

export default goalForm;
