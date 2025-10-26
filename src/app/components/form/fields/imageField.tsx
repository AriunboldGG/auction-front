import React, { useState } from 'react';
i
import { Button, Form } from 'antd';
import Image from 'next/image';

import placeholder from '@/assets/images/placeholder.jpg';
import { ImageUploadField } from '@/components/form/fields';
import { required } from '@/utils/rules';

type ImageFieldProps = {
  fieldName: string;
  width?: number;
  height?: number;
  imageSrc?: string;
  bgColor?: string;
  altText?: string;
  labelName?: string;
  isRequired?: boolean;
};

export default function ImageField({
  fieldName,
  width,
  height,
  imageSrc,
  bgColor = 'bg-gray',
  altText = '',
  labelName = '',
  isRequired = false,
}: ImageFieldProps) {
  const [isChange, setIsChange] = useState<boolean>(!imageSrc);
  return (
    <>
      <Button size="small" className="mb-3" onClick={() => setIsChange(!isChange)}>
        {isChange ? t`Cancel` : t`Change image`}
      </Button>
      {isChange ? (
        <Form.Item
          name={fieldName}
          label={labelName != '' ? labelName : `Image width (${width}x${height})px`}
          rules={isRequired ? [required] : []}
        >
          <ImageUploadField width={width} height={height} bg={bgColor} />
        </Form.Item>
      ) : (
        <div>
          <div className={`relative inline-block w-auto overflow-hidden rounded-lg ${bgColor}`}>
            <Image alt={altText} width={width} height={height} src={imageSrc ? imageSrc : placeholder?.src} priority />
          </div>
        </div>
      )}
    </>
  );
}
