import React from 'react';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Modal } from 'antd';

type Props = {
  close: () => void;
  data: ICellRendererParams;
  visible: boolean;
};

export default function ChangeAmount({ data, visible, close }: Props) {
  return (
    <Modal onCancel={close} title={t`Change loan amount`} open={visible}>
      <div>{data?.data}</div>
    </Modal>
  );
}
