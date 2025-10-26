'use client';
import React from 'react';
import { Skeleton } from 'antd';

import FeedbackForm from '@/app/[locale]/backoffice/feedback/form';
import { useParams } from '@/components/navigation';
import { useGetFeedbackQuery } from '@/gql/query/feedback/feedback.generated';

export default function Banner() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useGetFeedbackQuery({
    variables: { id: id },
    fetchPolicy: 'network-only',
  });

  if (loading) return <Skeleton active />;

  if (data && data.feedback) {
    return (
      <>
        {/* @ts-ignore*/}
        <FeedbackForm feedback={data.feedback} />
      </>
    );
  }
}
