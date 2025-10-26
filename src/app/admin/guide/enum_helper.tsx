import React from 'react';
import { FaRegFilePdf } from 'react-icons/fa6';
import { HiOutlineNewspaper } from 'react-icons/hi2';
import { TfiLayoutAccordionList } from 'react-icons/tfi';
import { ICellRendererParams } from '@ag-grid-community/core';
import { YoutubeOutlined } from '@ant-design/icons';
import { t } from '@lingui/core/macro';
import { Tag } from 'antd';

import { GuideAudienceKind, GuideCategory } from '@/gql/graphql';

function RenderGuideCategoryAsTag({ value }: ICellRendererParams) {
  try {
    switch (value) {
      case GuideCategory.Faq:
        return (
          <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
            <TfiLayoutAccordionList /> {mapTranslationOfCategory(value)}
          </Tag>
        );
      case GuideCategory.Video:
        return (
          <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
            <YoutubeOutlined /> {mapTranslationOfCategory(value)}
          </Tag>
        );
      case GuideCategory.Article:
        return (
          <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
            <HiOutlineNewspaper /> {mapTranslationOfCategory(value)}
          </Tag>
        );
      case GuideCategory.File:
        return (
          <Tag className="flex items-center gap-1" color={mapColorOfCategory(value)}>
            <FaRegFilePdf /> {mapTranslationOfCategory(value)}
          </Tag>
        );
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  } catch (error) {
    console.error('Error in RenderGuideCategoryAsTag', error);
    return <Tag>{t`Unknown`}</Tag>;
  }
}

function mapColorOfCategory(value: GuideCategory): string {
  switch (value) {
    case GuideCategory.Faq:
      return 'cyan';
    case GuideCategory.Video:
      return '#e62117';
    case GuideCategory.Article:
      return 'purple';
    case GuideCategory.File:
      return 'magenta';
    default:
      return 'default';
  }
}

function mapTranslationOfCategory(value: GuideCategory): string {
  switch (value) {
    case GuideCategory.Faq:
      return t`FAQ`;
    case GuideCategory.Video:
      return t`Video`;
    case GuideCategory.Article:
      return t`Article`;
    case GuideCategory.File:
      return t`PDF File`;
    default:
      return t`Unknown`;
  }
}

type GuideCategoryType = {
  [key: string]: GuideCategory;
};

function getGuideCategoryOptions() {
  return Object.keys(GuideCategory).map((key) => {
    const value = (GuideCategory as GuideCategoryType)[key];
    return {
      label: <Tag color={mapColorOfCategory(value)}>{mapTranslationOfCategory(value)}</Tag>,
      value,
    };
  });
}

function RenderAudienceAsTag({ value }: ICellRendererParams) {
  try {
    switch (value) {
      case GuideAudienceKind.User:
        return <Tag color={mapColorOfAudience(value)}>{mapTranslationOfAudience(value)}</Tag>;
      case GuideAudienceKind.Merchant:
        return <Tag color={mapColorOfAudience(value)}>{mapTranslationOfAudience(value)}</Tag>;
      case GuideAudienceKind.Admin:
        return <Tag color={mapColorOfAudience(value)}>{mapTranslationOfAudience(value)}</Tag>;
      case GuideAudienceKind.Everyone:
        return <Tag color={mapColorOfAudience(value)}>{mapTranslationOfAudience(value)}</Tag>;
      default:
        return <Tag>{t`Unknown`}</Tag>;
    }
  } catch (error) {
    console.error('Error in RenderAudienceKindAsTag', error);
    return <Tag>{t`Unknown`}</Tag>;
  }
}

function mapColorOfAudience(value: GuideAudienceKind): string {
  switch (value) {
    case GuideAudienceKind.User:
      return 'blue-inverse';
    case GuideAudienceKind.Merchant:
      return 'geekblue-inverse';
    case GuideAudienceKind.Admin:
      return 'magenta-inverse';
    case GuideAudienceKind.Everyone:
      return 'green-inverse';
    default:
      return 'default';
  }
}

function mapTranslationOfAudience(value: GuideAudienceKind): string {
  switch (value) {
    case GuideAudienceKind.User:
      return t`User`;
    case GuideAudienceKind.Merchant:
      return t`Merchant`;
    case GuideAudienceKind.Admin:
      return t`Admin`;
    case GuideAudienceKind.Everyone:
      return t`Everyone`;
    default:
      return t`Unknown`;
  }
}

type GuideAudienceType = {
  [key: string]: GuideAudienceKind;
};

function getGuideAudienceOptions() {
  return Object.keys(GuideAudienceKind).map((key) => {
    const value = (GuideAudienceKind as GuideAudienceType)[key];
    return {
      label: <Tag color={mapColorOfAudience(value)}>{mapTranslationOfAudience(value)}</Tag>,
      value,
    };
  });
}

export {
  getGuideAudienceOptions,
  getGuideCategoryOptions,
  mapColorOfAudience,
  mapColorOfCategory,
  mapTranslationOfAudience,
  mapTranslationOfCategory,
  RenderAudienceAsTag,
  RenderGuideCategoryAsTag,
};
