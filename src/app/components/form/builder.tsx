import * as React from 'react';
import { CloseOutlined } from '@ant-design/icons';
import {
  Button,
  Cascader,
  CascaderProps,
  Checkbox,
  CheckboxProps,
  Drawer,
  Form,
  FormInstance,
  FormItemProps,
  FormProps,
  Input,
  InputNumber,
  InputNumberProps,
  InputProps,
  Select,
  SelectProps,
  Switch,
  SwitchProps,
} from 'antd';
import { PasswordProps, TextAreaProps } from 'antd/es/input';
import * as PropTypes from 'prop-types';

import { DayjsDatePicker, DayjsDatePickerProps } from './fields';
import { ParserKey, withParser, withPickParser } from './lib';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FormValues = Record<string, any>;

interface BaseFormFields {
  labelCol?: FormProps['labelCol'];
  layout?: FormProps['layout'];
  loading?: boolean;
  header?: string | React.ReactNode;
  values?: FormValues;
  toggle: () => void;
  submitText?: string;
  valuePropName?: string;
  onSubmit: (values: FormValues) => void;
  picker?: Record<string, 1>;
  parser?: Record<string, ParserKey>;
  maskClosable?: boolean;
  width?: number;
  dynamicUpdater?: (form: FormInstance, values: FormValues) => void;
  cancelText?: string;
}

export type FormBuilderModalProps = BaseFormFields &
  ({ items: Array<ItemProp & DynamicInputProps>; children?: never } | { items?: never; children: React.ReactNode });

type FormItemKeys = 'noStyle' | 'label' | 'dependencies' | 'wrapperCol' | 'name' | 'extra' | 'rules' | 'help' | 'labelCol';

type ItemProp = Pick<FormItemProps, FormItemKeys> & ConditionalProps;

export type SelectType = Omit<SelectProps, 'type'> & { type: 'select' };
export type CascaderType = Omit<CascaderProps, 'type'> & { type: 'cascader' };
export type NumberType = Omit<InputNumberProps, 'type'> & { type: 'number' | 'money' };
export type NormalInputType = Omit<InputProps, 'type'> & { type?: never };
export type CheckboxType = Omit<CheckboxProps, 'type'> & { type: 'checkbox' };
export type PasswordType = Omit<PasswordProps, 'type'> & { type: 'password' };
export type TextType = Omit<TextAreaProps, 'type'> & { type: 'textarea' };
export type SwitchType = Omit<SwitchProps, 'type'> & { type: 'switch' };
export type DateTimeType = Omit<DayjsDatePickerProps, 'type'> & { type: 'datetime' };

export type AnyInputType<T extends React.ElementType> = {
  type: T;
} & React.ComponentProps<T>;

type DynamicInputProps =
  | SelectType
  | CascaderType
  | NumberType
  | NormalInputType
  /**
   * Array specific type inference 4.7 оос орж ирэх тул энэ чигээр нь үлдээлээ
   * Бүү өөрчилмой
   * https://github.com/microsoft/TypeScript/pull/48538 */
  | AnyInputType<React.ElementType>
  | PasswordType
  | CheckboxType
  | TextType
  | DateTimeType
  | SwitchType;

function FormBuilderModal({
  picker,
  labelCol,
  loading,
  header,
  values = {},
  toggle,
  layout = 'vertical',
  submitText = 'Submit',
  onSubmit,
  valuePropName,
  parser,
  items,
  maskClosable,
  width = 500,
  children,
  dynamicUpdater,
  cancelText = 'Хаах',
}: FormBuilderModalProps) {
  const [form] = Form.useForm();
  return (
    <Drawer
      width={width}
      title={header}
      onClose={toggle}
      closeIcon={<CloseOutlined size={20} />}
      maskClosable={maskClosable}
      open
      footer={
        <div style={{ textAlign: 'right' }}>
          <Button onClick={toggle} style={{ marginRight: 8 }}>
            {cancelText}
          </Button>
          <Button loading={loading} onClick={form.submit} type="primary">
            {submitText}
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout={layout}
        labelCol={labelCol}
        initialValues={values}
        onValuesChange={dynamicUpdater ? (changedValues) => dynamicUpdater(form, changedValues) : undefined}
        onFinish={(obj) => {
          if (picker) onSubmit(withPickParser({ ...values, ...obj }, picker));
          else if (parser) onSubmit(withParser({ ...values, ...obj }, parser));
          else onSubmit({ ...values, ...obj });
        }}
      >
        {children ||
          items?.map(
            (
              {
                type,
                label,
                name,
                noStyle,
                labelCol: lc,
                dependencies,
                rules,
                conditionField,
                condition,
                wrapperCol,
                help,
                extra,
                ...rest
              },
              idx,
            ) => (
              <Conditional key={idx} conditionField={conditionField} condition={condition}>
                <Form.Item
                  noStyle={noStyle}
                  label={label}
                  dependencies={dependencies}
                  valuePropName={valuePropName || dynamicValuePropName(type)}
                  wrapperCol={wrapperCol}
                  labelCol={lc}
                  name={name}
                  extra={extra}
                  rules={rules}
                  help={help}
                >
                  {renderInput({ type, ...rest, form })}
                </Form.Item>
              </Conditional>
            ),
          )}
      </Form>
      {/* <form autoComplete={autoComplete}>{children || <Inputs items={items} onSubmit={onSubmit} />}</form> */}
    </Drawer>
  );
}

export interface ConditionalProps {
  conditionField?: string;
  condition?: (val: FormValues) => boolean;
  children?: React.ReactNode;
}

function Conditional({ conditionField, condition, children }: ConditionalProps) {
  if (conditionField) {
    return (
      <Form.Item noStyle dependencies={[conditionField]}>
        {(form) => {
          if (condition && condition(form.getFieldValue(conditionField))) return children;
          return null;
        }}
      </Form.Item>
    );
  }
  return <>{children}</>;
}

export type InputType =
  | 'cascader'
  | 'select'
  | 'money'
  | 'number'
  | 'checkbox'
  | 'password'
  | 'textarea'
  | 'switch'
  | 'file'
  | 'upload'
  | 'datetime';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderInput({ options, children, type, ...rest }: any) {
  if (type && typeof type !== 'string') {
    const Comp = type;
    return <Comp {...rest}>{children}</Comp>;
  }

  if (type === 'select')
    return (
      <Select {...rest} options={options}>
        {children}
      </Select>
    );
  if (type === 'money' || 'number' === type)
    return (
      <InputNumber
        style={{ width: '100%' }}
        formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
        parser={(value) => value?.replace(/(,*)/g, '') || ''}
        {...rest}
      />
    );
  const RealInput = dynamicInput(type);
  return (
    <RealInput {...rest} options={options} type={type}>
      {children}
    </RealInput>
  );
}

function dynamicInput(type?: InputType): React.ElementType {
  if (type === 'checkbox') return Checkbox;
  if (type === 'password') return Input.Password;
  if (type === 'textarea') return Input.TextArea;
  if (type === 'switch') return Switch;
  if (type === 'cascader') return Cascader;
  if (type === 'datetime') return DayjsDatePicker;
  if (type === 'file') return Upload;

  return Input;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Upload({ value, onChange }: any) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Input type="file" value={value} onChange={(e: any) => onChange(e.target.files[0])} />;
}

function dynamicValuePropName(type?: string) {
  if (type === 'switch') return 'checked';
  if (type === 'file') return 'file';
  if (type === 'upload') return 'fileList';

  return undefined;
}

FormBuilderModal.propTypes = {
  loading: PropTypes.bool,
  toggle: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        dependencies: PropTypes.arrayOf(PropTypes.string),
        label: PropTypes.string,
        type: PropTypes.oneOf(['checkbox', 'password', 'textarea', 'switch', 'money', 'number']).isRequired,
      }),
      // PropTypes.shape({ name: PropTypes.string.isRequired, label: PropTypes.string, type: PropTypes.string }),
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        label: PropTypes.string,
        dependencies: PropTypes.arrayOf(PropTypes.string),
        type: PropTypes.oneOf(['select']).isRequired,
        options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.any.isRequired, label: PropTypes.string.isRequired })),
      }),
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        label: PropTypes.string,
        type: PropTypes.any.isRequired,
      }),
      PropTypes.shape({ name: PropTypes.string.isRequired, label: PropTypes.string }),
      PropTypes.shape({ name: PropTypes.array.isRequired, label: PropTypes.string }),
      PropTypes.shape({ type: PropTypes.elementType }),
    ]),
  ).isRequired,
  values: PropTypes.object,
  parser: PropTypes.object,
  submitText: PropTypes.string,
  header: PropTypes.any,
  onSubmit: PropTypes.func.isRequired,
  dynamicUpdater: PropTypes.func,
};

export default FormBuilderModal;
