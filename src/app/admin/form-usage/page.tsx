'use client';
import React from 'react';
import { Button } from 'antd';

import FormBuilder from '@/components/form/FormBuilder';
import FormBuilderModal from '@/components/form/FormBuilderModal';
import PageHeader from '@/components/template/common/PageHeader';
import Panel from '@/components/template/common/Panel';
import { email, required } from '@/utils/rules';

export default function FormUsagePage() {
  const [openDrawer, setOpenDrawer] = React.useState(false);
  return (
    <div>
      <PageHeader
        title="Form usage"
        rightSection={
          <div className="flex items-center gap-4">
            <Button onClick={() => setOpenDrawer(true)} type="primary">
              Open drawer
            </Button>
            <Button type="default" onClick={() => setOpenDrawer(true)}>
              Add something
            </Button>
            <Button className="sp-btn-success" onClick={() => setOpenDrawer(true)}>
              Success button
            </Button>
            <Button danger onClick={() => setOpenDrawer(true)}>
              Success button
            </Button>
          </div>
        }
      />
      <div className="w-1/2">
        <Panel title="Form using with items" hasHeader={true}>
          <FormBuilder
            values={{}}
            header="Form usage"
            items={[
              {
                name: 'name',
                label: 'Name',
                rules: [
                  {
                    required: true,
                    message: 'Dolor sunt anim ea dolor nulla fugiat tempor nulla consectetur do.',
                  },
                  email,
                ],
              },
              { name: 'email', label: 'Email', rules: [required, email] },
              {
                name: 'file',
                label: 'File',
                rules: [required],
                type: 'file',
                onChange: () => false,
                options: { multiple: true },
              },
              { name: 'check', label: 'Checkbox', rules: [required], type: 'textarea', rows: 10 },
              {
                name: 'date',
                label: 'Datepicker',
                type: 'datetime',
                rules: [required],
                options: { format: 'YYYY-MM-DD HH:mm:ss' },
              },
            ]}
            loading={false}
            onSubmit={() => false}
            submitText="Submit"
            clickCancelBtn={() => false}
          />
        </Panel>
      </div>
      {!!openDrawer && (
        <FormBuilderModal
          values={{}}
          header="Form usage"
          items={[{ name: 'name', label: 'Name', rules: [required] }]}
          loading={false}
          onSubmit={() => false}
          toggle={() => setOpenDrawer(false)}
          submitText="Submit"
        />
      )}
    </div>
  );
}
