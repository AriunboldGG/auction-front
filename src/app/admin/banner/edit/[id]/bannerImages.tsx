'use client';

import React, { useState } from 'react';
import { FaTrash } from 'react-icons/fa6';
import { t } from '@lingui/core/macro';
import { Button, Card, Input } from 'antd';
import { v4 as uuidv4 } from 'uuid';

import BrowseImage from '@/components/form/browseImage';

export type ImageType = {
  id: string;
  title: string;
  description: string;
  link: string;
  url?: string;
};

type BannerImageProps = {
  data: ImageType[];
  updateImageData: (data: ImageType[]) => void;
};

export default function BannerImages({ data, updateImageData }: BannerImageProps) {
  const [browse, setBrowse] = useState(false);

  const handeOnChange = (item: ImageType, value: string, field: 'title' | 'description' | 'link') => {
    const temp = data.map((obj) => ({ ...obj }));
    temp.map((x) => {
      if (x.id === item.id) {
        if (field === 'title') x.title = value;
        if (field === 'description') x.description = value;
        if (field === 'link') x.link = value;
      }
    });
    updateImageData(temp);
  };

  return (
    <>
      <Button onClick={() => setBrowse(true)}>{t`Add image`}</Button>
      <div className="mt-5 flex flex-row flex-wrap gap-2">
        {data.map((item, i) => (
          <Card
            draggable
            key={i}
            hoverable
            style={{ width: 280 }}
            cover={
              <div className="relative">
                <img alt="example" src={item.url} />
                <Button
                  icon={<FaTrash />}
                  size="small"
                  className="absolute right-2 top-2"
                  danger
                  onClick={() => {
                    const temp = data.filter((obj) => obj.id !== item.id);
                    updateImageData(temp);
                  }}
                />
              </div>
            }
          >
            <div className="flex flex-col gap-2">
              <Input value={item.title} placeholder={t`Title`} onChange={(e) => handeOnChange(item, e.target.value, 'title')} />
              <Input.TextArea
                value={item.description}
                placeholder={t`Description`}
                onChange={(e) => handeOnChange(item, e.target.value, 'description')}
              />
              <Input value={item.link} placeholder={t`Link`} onChange={(e) => handeOnChange(item, e.target.value, 'link')} />
            </div>
          </Card>
        ))}
      </div>
      {browse && (
        <BrowseImage
          close={() => setBrowse(false)}
          choose={(file) => {
            updateImageData([{ id: uuidv4(), title: '', description: '', link: '', url: file.file!.url }, ...data]);
            setBrowse(false);
          }}
        />
      )}
    </>
  );
}
