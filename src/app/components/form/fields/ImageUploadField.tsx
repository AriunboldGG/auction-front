'use client';
import React, { useEffect, useRef, useState } from 'react';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
i
import { Button, Image, message, Space } from 'antd';

import placeholder from '@/assets/images/placeholder.jpg';

export interface ImageUploadFieldProps {
  imageUrl?: string;
  onChange?: (value?: File) => void;
  width?: number;
  height?: number;
  bg?: string;
}

const MAX_FILE_SIZE = 1024 * 1024; // 1MB

export function ImageUploadField({ imageUrl, onChange, width = 100, height = 100, bg = '#ffffff' }: ImageUploadFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<File | undefined>(undefined);
  const [isDeleted, setIsDeleted] = useState(false);
  const [srcValue, setSrcValue] = useState<string | undefined>(imageUrl || placeholder?.src);

  useEffect(() => {
    if (image) {
      setSrcValue(URL.createObjectURL(image));
    } else if (isDeleted) {
      setSrcValue(placeholder?.src);
    } else if (imageUrl) {
      setSrcValue(imageUrl);
    } else {
      setSrcValue(placeholder?.src);
    }
  }, [image, imageUrl, isDeleted]);

  return (
    <div className="inline-block overflow-hidden rounded-md">
      <Image
        src={srcValue}
        fallback={placeholder?.src}
        alt="Upload Image"
        width={width}
        height={height}
        className={`overflow-hidden rounded-full object-cover object-center ${bg}`}
        preview={{
          visible: false,
          mask: (
            <Space size={10}>
              <Button
                ghost
                size="small"
                icon={<UploadOutlined />}
                className="thumb-btn"
                onClick={() => fileRef.current?.click()}
              />
              <Button
                ghost
                size="small"
                icon={<DeleteOutlined />}
                className="thumb-btn"
                onClick={() => {
                  onChange?.(undefined);
                  imageUrl = undefined;
                  setImage(undefined);
                  setIsDeleted(true);
                }}
              />
            </Space>
          ),
        }}
      />
      <input
        ref={fileRef}
        style={{ display: 'none' }}
        type="file"
        onChange={(e) => {
          const file = e.target?.files?.[0];
          if (!file) return;
          if (file.size > MAX_FILE_SIZE) {
            message.error(t`File size should be less than 1MB`);
            return;
          }
          setImage(file);
          onChange?.(file);
        }}
        accept="image/jpeg, image/png, image/webp, image/gif"
      />
    </div>
  );
}
