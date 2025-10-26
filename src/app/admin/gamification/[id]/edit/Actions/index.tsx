import { FC } from 'react';
import { MessageDescriptor } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import { ChangeCryptoWallet } from '@/app/[locale]/backoffice/gamification/[id]/edit/Actions/ChangeCryptoWallet';

import { ActionProps } from './ActionProps';
import { ChangeCreditScore } from './ChangeCreditScore';
import { ChangeLoyaltyLevel } from './ChangeLoyaltyLevel';

const goalForm: Record<string, { name: MessageDescriptor; component: FC<ActionProps> } | undefined> = {
  'Gamification::Action::ChangeLoyaltyLevel': {
    name: msg({ message: 'Gamification::Action::ChangeLoyaltyLevel' }),
    component: ChangeLoyaltyLevel,
  },
  'Gamification::Action::ChangeCreditScore': {
    name: msg({ message: 'Gamification::Action::ChangeCreditScore' }),
    component: ChangeCreditScore,
  },
  'Gamification::Action::ChangeCryptoWallet': {
    name: msg({ message: 'Gamification::Action::ChangeCryptoWallet' }),
    component: ChangeCryptoWallet,
  },
  // 'Gamification::Goal::Product': {
  //   name: msg({ message: 'Gamification::Goal::Product' }),
  //   component: Product,
  // },
};

export default goalForm;
