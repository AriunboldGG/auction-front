// components/custom-editor.js

import React from 'react';
import Editor from '@ckeditor/ckeditor5-build-classic';
import { CKEditor } from '@ckeditor/ckeditor5-react';

type SpCkeditorProps = {
  initialData: string | undefined;
  onChange: (data: string) => void;
};

function SpCkeditor({ initialData, onChange }: SpCkeditorProps) {
  return (
    <CKEditor
      editor={Editor}
      data={initialData}
      onChange={(_, editor) => {
        const data = editor.getData();
        onChange(data);
      }}
    />
  );
}

export default SpCkeditor;
