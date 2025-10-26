import * as React from 'react';
import { Drawer } from 'antd';

import FormBuilder, { FormBuilderProps } from './FormBuilder';

export type FormBuilderModalProps = Omit<FormBuilderProps, 'clickCancelBtn'> & {
  toggle: () => void;
  maskClosable?: boolean;
  children?: React.ReactNode;
};

function FormBuilderModal({
  loading,
  header,
  values = {},
  toggle,
  items,
  width = 500,
  maskClosable = true,
  children,
  ...props
}: FormBuilderModalProps) {
  return (
    <Drawer width={width} title={header} onClose={toggle} maskClosable={maskClosable} open>
      {children}
      <FormBuilder items={items ? items : []} values={values} clickCancelBtn={toggle} {...props} loading={loading!} />
    </Drawer>
  );
}

export default FormBuilderModal;
