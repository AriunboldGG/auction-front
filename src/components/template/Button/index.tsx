import React from 'react';
import { Button, ButtonProps } from 'antd';

type CustomProps = {
  action?: 'primary' | 'success' | 'error' | 'warning' | 'default';
};

export default function ButtonComponent(props: ButtonProps & CustomProps) {
  let className = '';
  switch (props.action) {
    case 'primary':
      className = 'bg-primary border-primary hover:bg-primary/80 text-white hover:!text-white';
      break;
    case 'success':
      className = 'bg-success border-success hover:bg-success/80 hover:!border-success text-white hover:!text-white';
      break;
    case 'error':
      className = 'bg-danger border-danger hover:bg-danger/80 hover:!border-danger text-white hover:!text-white';
      break;
    case 'warning':
      className = 'bg-warning border-warning hover:bg-warning/80 hover:!border-warning text-white hover:!text-white';
      break;
    default:
      className = 'bg-bodydark1 border-bodydark1 hover:bg-stroke hover:!border-bodydark1 text-black-2 hover:!text-black-2';
  }
  return (
    <Button className={className} {...props}>
      {props.children}
    </Button>
  );
}
