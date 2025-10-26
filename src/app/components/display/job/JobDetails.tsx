import * as React from 'react';
import { CheckCircleOutlined, CiCircleOutlined, FileOutlined, ReloadOutlined } from '@ant-design/icons';
import { i18n } from '@lingui/core';
i
import { Progress, Tag } from 'antd';
import dayjs from 'dayjs';
import durationPlugin from 'dayjs/plugin/duration';

import { JobLogsQuery } from '@/gql/query/jobs/jobs.generated';
import { useJobUpdatedSubscription } from '@/gql/subscription/jobUpdated.generated';

dayjs.extend(durationPlugin);

type JobNode = JobLogsQuery['jobLogs']['edges'][0]['node'];

export const dateFilterMap: Record<string, string> = {
  paid_at: t`By paid date`,
  shipped_at: t`By shipped date`,
  completed_at: t`By completed date`,
};

export function JobDetails({ job }: { job: JobNode }) {
  useJobUpdatedSubscription({ variables: { id: job.id }, skip: !['queued', 'running'].includes(job.status) });
  const duration = dayjs(job.completedAt || new Date()).diff(dayjs(job.startedAt));
  const durationObj = dayjs.duration(duration);
  const eta = job.percentComplete ? (duration / job.percentComplete) * 100 : 0;
  const etaObj = dayjs.duration(eta - duration);
  // const arg = job.arguments;

  return (
    <div className="border-gray-200 flex gap-6 rounded-md border bg-white p-4">
      <div className="flex h-fit w-fit rounded-lg p-2" style={{ border: '1px solid #F5F5F5' }}>
        <FileOutlined className="!h-6 !w-6" />
      </div>
      <div>
        <div className="mb-1.5 flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span>{t`Status`}:</span>
            <div className="min-w-[85px]">
              <StatusTag status={job.status} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>{t`ID`}:</span>
            <span>{job.jobId}</span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span>{t`Requested at`}:</span>
            <div className="min-w-[114px]">
              <Tag>{i18n.date(job.createdAt, { dateStyle: 'short', timeStyle: 'short' })}</Tag>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>{t`Started at`}:</span>
            <div className="min-w-[114px]">
              <Tag>{i18n.date(job.startedAt, { dateStyle: 'short', timeStyle: 'short' })}</Tag>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>{t`Duration`}:</span>
            <div className="min-w-[49px]">
              <Tag>{`${durationObj.hours() > 0 ? `${durationObj.hours()}h:` : ''}${durationObj.minutes()}m:${durationObj.seconds()}s`}</Tag>
            </div>
          </div>
          {job.completedAt ? (
            <div className="flex items-center gap-2">
              <span>{t`Completed at`}:</span>
              <div className="min-w-[113px]">
                <Tag>{i18n.date(job.completedAt, { dateStyle: 'short', timeStyle: 'short' })}</Tag>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span>{t`ETA`}:</span>
              <div className="min-w-[113px]">
                <Tag>{`${etaObj.hours() > 0 ? `${etaObj.hours()}h:` : ''}${etaObj.minutes()}m:${etaObj.seconds()}s`}</Tag>
              </div>
            </div>
          )}
        </div>
        {!job.completedAt ? <Progress className="mt-2" percent={job.percentComplete} /> : <div className="mt-2 h-[14px]" />}
        {!!job.errorMessage && <>Error: {job.errorMessage}</>}
      </div>
    </div>
  );
}

const colors: Record<string, string> = { running: 'processing', complete: 'success', failed: 'error', error: 'error' };

const icons: Record<string, JSX.Element> = {
  running: <ReloadOutlined />,
  complete: <CheckCircleOutlined />,
  failed: <CiCircleOutlined />,
  error: <CiCircleOutlined />,
};

function StatusTag({ status }: { status?: string }) {
  return (
    <Tag
      icon={status ? icons[status] : undefined}
      className="flex items-center gap-1"
      color={status ? colors[status] : undefined}
    >
      {status}
    </Tag>
  );
}
