import React, { useContext, useEffect, useState } from 'react';
i
import { Form, Input } from 'antd';

import { IsManagerOnMerchant, IsSellerOnMerchant } from '@/utils/helper';
import { UserContext } from '@/utils/providers';
import { MerchantContext } from '@/utils/providers/MerchantProvider';

export default function AccountDetailForm() {
  const { user } = useContext(UserContext);
  const { merchant } = useContext(MerchantContext);
  const [merchantRole, setMerchantRole] = useState('');

  useEffect(() => {
    if (user?.roleMatrix) {
      setMerchantRole(
        IsManagerOnMerchant(user, merchant.id) ? t`Manager` : IsSellerOnMerchant(user, merchant.id) ? t`Seller` : '',
      );
    }
  }, [user, merchant.id]);

  return (
    <div className="xsm:px-5 sm:px-10 md:px-30">
      <h3 className="pb-2 text-center text-xl uppercase">{t`My details`}</h3>
      <Form disabled size="large" layout="vertical" requiredMark={false}>
        <Form.Item name="id" hidden>
          <Input type="hidden" value={user?.id} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`First name`}</span>}>
          <Input type="text" value={user?.firstName} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Last name`}</span>}>
          <Input type="text" value={user?.lastName} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Phone number`}</span>}>
          <Input type="text" value={user?.phone} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Email address`}</span>}>
          <Input type="text" value={user?.email} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Region`}</span>}>
          <Input type="text" value={user?.region.name} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Merchant name`}</span>}>
          <Input type="text" value={merchant.name} />
        </Form.Item>
        <Form.Item label={<span className="text-black">{t`Role`}</span>}>
          <Input type="text" value={merchantRole} />
        </Form.Item>
      </Form>
    </div>
  );
}
