'use client';
import React from 'react';
import { Skeleton } from 'antd';

import DocumentTemplateForm from '@/app/[locale]/backoffice/document-template/components/form';
import { useParams } from '@/components/navigation';
import { useGetDocumentTemplateByIdQuery } from '@/gql/query/documentTemplates/documentTemplateById.generated';

export default function DocumentTemplateDetail() {
  const params = useParams();
  const { data, loading } = useGetDocumentTemplateByIdQuery({
    variables: { id: params.id?.toString()! },
    fetchPolicy: 'network-only',
    skip: !params.id,
  });

  if (loading) return <Skeleton active />;
  if (data?.documentTemplate) return <DocumentTemplateForm documentTemplate={data.documentTemplate} />;
}
