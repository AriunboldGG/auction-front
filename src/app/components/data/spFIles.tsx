'use client';

import React, { useRef, useState } from 'react';
i
import { Button, Input, notification, Skeleton, Spin } from 'antd';

import FileItem from '@/components/data/fileItem';
import { useCreateFileMutation } from '@/gql/mutation/spFile/create.generated';
import { SpFilesQuery, useSpFilesQuery } from '@/gql/query/spFile/spFiles.generated';
import { useDebounce } from '@/utils/helper';
import { FileTypes } from '@/utils/helper/fileTypes';

type SpFilesProps = {
  choose: (file: SpFilesQuery['spFiles']['nodes'][0]) => void;
  fileType?: FileTypes;
};

export default function SpFiles({ choose, fileType = FileTypes.All }: SpFilesProps) {
  const [create, { loading: creating }] = useCreateFileMutation({ context: { upload: true } });
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [offset, setOffset] = useState(0);

  const { data, loading, refetch } = useSpFilesQuery({
    variables: {
      filter: {
        filename: { cont: debouncedSearch },
        contentType: { cont: fileType },
      },
      first: 50,
      offset,
    },
    fetchPolicy: 'network-only',
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-row gap-2">
        <input
          ref={inputRef}
          type="file"
          onChange={(e) => {
            const file = e.target?.files?.[0];
            if (file) {
              create({ variables: { file } }).then(() => {
                notification.success({ message: t`File uploaded` });
                inputRef.current!.value = '';
                refetch();
              });
            }
          }}
        />
        {creating && <Spin />}
      </div>
      <Input placeholder={t`Search`} value={search} onChange={(e) => setSearch(e.target.value)} />
      {loading ? (
        <Skeleton />
      ) : (
        <div className="flex flex-row flex-wrap gap-2">
          {data?.spFiles.nodes.map((file) => <FileItem file={file} choose={choose} key={file.id} />)}
        </div>
      )}
      <Button className="w-full" onClick={() => setOffset((prev) => prev + 1)}>{t`Load more`}</Button>
    </div>
  );
}
