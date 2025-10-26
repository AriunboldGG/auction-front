'use client';
import React from 'react';
import { Skeleton } from 'antd';

import GuideForm from '@/app/[locale]/backoffice/guide/form';
import { useParams } from '@/components/navigation';
import { useGetGuideQuery } from '@/gql/query/guide/guide.generated';

export default function Banner() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useGetGuideQuery({ variables: { id: id, includeFile: true } });
  const guide = data?.guide?.__typename === 'Guide' ? data?.guide : undefined;
  if (loading) return <Skeleton active />;
  return <GuideForm guide={guide} />;
}
