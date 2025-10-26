import React from 'react';
import { FaRegHandshake } from 'react-icons/fa6';
import { IoBugOutline } from 'react-icons/io5';
import { MdOutlineReportProblem, MdOutlineSettingsSuggest } from 'react-icons/md';
import { ICellRendererParams } from '@ag-grid-community/core';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { FeedbackCategory, FeedbackStatus, FeedbackSystem } from '@/gql/graphql';

function RenderFeedbackCategoryAsTag({ value }: ICellRendererParams) {
  switch (value) {
    case FeedbackCategory.Suggestion:
      return (
        <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
          <MdOutlineSettingsSuggest /> {mapTranslationOfCategory(value)}
        </Tag>
      );
    case FeedbackCategory.AboutCooperation:
      return (
        <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
          <FaRegHandshake /> {mapTranslationOfCategory(value)}
        </Tag>
      );
    case FeedbackCategory.BugReport:
      return (
        <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
          <IoBugOutline /> {mapTranslationOfCategory(value)}
        </Tag>
      );
    case FeedbackCategory.Complaint:
      return (
        <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
          <MdOutlineReportProblem /> {mapTranslationOfCategory(value)}
        </Tag>
      );
    case FeedbackCategory.Other:
      return (
        <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
          {mapTranslationOfCategory(value)}
        </Tag>
      );
    default:
      return <Tag color="default">{value}</Tag>;
  }
}

function mapColorOfCategory(value: FeedbackCategory): string {
  switch (value) {
    case FeedbackCategory.Suggestion:
      return 'green';
    case FeedbackCategory.AboutCooperation:
      return 'lime';
    case FeedbackCategory.BugReport:
      return 'error';
    case FeedbackCategory.Complaint:
      return 'red';
    case FeedbackCategory.Other:
      return 'orange';
    default:
      return 'default';
  }
}

function mapTranslationOfCategory(value: FeedbackCategory): string {
  switch (value) {
    case FeedbackCategory.AboutCooperation:
      return t`About cooperation`;
    case FeedbackCategory.Suggestion:
      return t`Suggestion`;
    case FeedbackCategory.Complaint:
      return t`Complaint`;
    case FeedbackCategory.BugReport:
      return t`Bug report`;
    case FeedbackCategory.Other:
      return t`Other`;
    default:
      return t`Unknown`;
  }
}

function RenderStatusAsTag({ value }: ICellRendererParams) {
  switch (value) {
    case FeedbackStatus.Pending:
      return <Tag color={mapColorOfStatus(value)}>{mapTranslationOfStatus(value)}</Tag>;
    case FeedbackStatus.Resolved:
      return <Tag color={mapColorOfStatus(value)}>{mapTranslationOfStatus(value)}</Tag>;
    default:
      return <Tag>{value}</Tag>;
  }
}

function mapColorOfStatus(value: FeedbackStatus): string {
  switch (value) {
    case FeedbackStatus.Pending:
      return 'blue-inverse';
    case FeedbackStatus.Resolved:
      return 'success';
    default:
      return 'default';
  }
}

function mapTranslationOfStatus(value: FeedbackStatus): string {
  switch (value) {
    case FeedbackStatus.Pending:
      return t`Pending`;
    case FeedbackStatus.Resolved:
      return t`Resolved`;
    default:
      return t`Unknown`;
  }
}

function mapTranslationOfSystem(value: FeedbackSystem): string {
  switch (value) {
    case FeedbackSystem.MerchantWeb:
      return t`Merchant web`;
    case FeedbackSystem.BackofficeWeb:
      return t`Backoffice`;
    case FeedbackSystem.Mobile:
      return t`Mobile app`;
    default:
      return t`Unknown`;
  }
}

type FeedbackCategoryType = {
  [key: string]: FeedbackCategory;
};

function getFeedbackCategoryOptions() {
  return Object.keys(FeedbackCategory).map((key: string) => {
    const value = (FeedbackCategory as FeedbackCategoryType)[key];
    return {
      value,
      label: <Tag color={mapColorOfCategory(value)}>{mapTranslationOfCategory(value)}</Tag>,
    };
  });
}

type FeedbackSystemType = {
  [key: string]: FeedbackSystem;
};

function getFeedbackSystemOptions() {
  return Object.keys(FeedbackSystem).map((key: string) => {
    const value = (FeedbackSystem as FeedbackSystemType)[key];
    return {
      value,
      label: <span>{mapTranslationOfSystem(value)}</span>,
    };
  });
}

type FeedbackStatusType = {
  [key: string]: FeedbackStatus;
};

function getFeedbackCategoryStatuses() {
  return Object.keys(FeedbackStatus).map((key: string) => {
    const value = (FeedbackStatus as FeedbackStatusType)[key];
    return {
      value,
      label: <Tag color={mapColorOfStatus(value)}>{mapTranslationOfStatus(value)}</Tag>,
    };
  });
}

export {
  getFeedbackCategoryOptions,
  getFeedbackCategoryStatuses,
  getFeedbackSystemOptions,
  mapColorOfCategory,
  mapColorOfStatus,
  mapTranslationOfCategory,
  mapTranslationOfStatus,
  mapTranslationOfSystem,
  RenderFeedbackCategoryAsTag,
  RenderStatusAsTag,
};
