import React from 'react';
i
import { Modal } from 'antd';

import SpFiles from '@/components/data/spFIles';
import { SpFilesQuery } from '@/gql/query/spFile/spFiles.generated';
import { FileTypes } from '@/utils/helper/fileTypes';

type BrowseImageProps = {
  close: () => void;
  choose: (file: SpFilesQuery['spFiles']['nodes'][0]) => void;
};

export default function BrowseImage({ close, choose }: BrowseImageProps) {
  return (
    <Modal open onCancel={() => close()} title={t`Browse image`} width={1400} footer={false}>
      <SpFiles choose={choose} fileType={FileTypes.Image} />
    </Modal>
  );
}
