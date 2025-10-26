'use client';

import React from 'react';
i
import { Button, Image } from 'antd';

import excel from '@/assets/images/file_thumbnails/excel.webp';
import pdf from '@/assets/images/file_thumbnails/pdf.png';
import ppt from '@/assets/images/file_thumbnails/ppt.png';
import word from '@/assets/images/file_thumbnails/word.jpeg';
import placeholder from '@/assets/images/placeholder.jpg';
import { SpFilesQuery } from '@/gql/query/spFile/spFiles.generated';

type FileItemProps = {
  file: SpFilesQuery['spFiles']['nodes'][0];
  choose: (file: SpFilesQuery['spFiles']['nodes'][0]) => void;
};

export default function FileItem({ file, choose }: FileItemProps) {
  return (
    <div key={file.id} className="flex w-[80px] flex-col gap-1 overflow-x-hidden">
      <span className="truncate text-xs">{file.filename}</span>
      <RenderImage url={file.file?.url} contentType={file.contentType} />
      <Button onClick={() => choose(file)} size="small">{t`choose`}</Button>
    </div>
  );
}

type RenderImageProp = {
  url: string | undefined;
  contentType: string | undefined;
};

function RenderImage({ url = '', contentType = '' }: RenderImageProp) {
  if (url == '' || contentType == '') return <Image alt="img" width={80} height="auto" src={url} />;

  if (contentType.includes('image/')) return <Image alt="img" width={80} height="auto" src={url} preview={{ src: url }} />;
  else if (contentType.includes('sheet')) return <Image alt="img" width={80} height="auto" src={excel.src} preview={false} />;
  else if (contentType.includes('word')) return <Image alt="img" width={80} height="auto" src={word.src} preview={false} />;
  else if (contentType.includes('ppt')) return <Image alt="img" width={80} height="auto" src={ppt.src} preview={false} />;
  else if (contentType.includes('pdf')) return <Image alt="img" width={80} height="auto" src={pdf.src} preview={false} />;
  else return <Image alt="img" width={80} height="auto" src={placeholder.src} />;
}
