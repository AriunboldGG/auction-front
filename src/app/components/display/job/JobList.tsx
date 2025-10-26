import * as React from 'react';
import { useCallback } from 'react';
i
import { Button, List } from 'antd';

import { JobLogsQuery, JobLogsQueryResult } from '@/gql/query/jobs/jobs.generated';

import { JobDetails } from './JobDetails';

export const JobList = ({ query: { data, loading, fetchMore } }: { query: JobLogsQueryResult }) => {
  const renderItem = useCallback(
    ({ node }: JobLogsQuery['jobLogs']['edges'][0]) => (
      <List.Item
        className="!border-none !py-2.5"
        actions={
          node.file
            ? [
                <a
                  key="download"
                  href={node.file}
                  className="anchor-link text-red-500 font-semibold"
                  target="_blank"
                >{t`Download`}</a>,
              ]
            : undefined
        }
      >
        <div className="flex-1">
          {/*{!node.file && node.status === 'running' && (*/}
          {/*  <Progress*/}
          {/*    className="mb-2"*/}
          {/*    percent={node.percentComplete}*/}
          {/*    format={(percent) => node.message || `${percent}%`}*/}
          {/*    size={{ height: 25 }}*/}
          {/*    percentPosition={{ align: 'center', type: 'inner' }}*/}
          {/*  />*/}
          {/*)}*/}
          <JobDetails job={node} />
        </div>
      </List.Item>
    ),
    [],
  );

  return (
    <List
      loading={loading}
      className="mt-4 max-w-6xl py-1"
      itemLayout="horizontal"
      rowKey={(item) => item.node.id}
      loadMore={
        data?.jobLogs?.pageInfo?.hasNextPage ? (
          <Button
            className="mt-3"
            onClick={() => fetchMore({ variables: { after: data?.jobLogs?.pageInfo.endCursor } })}
          >{t`Load more`}</Button>
        ) : undefined
      }
      dataSource={data?.jobLogs?.edges}
      renderItem={renderItem}
    />
  );
};
