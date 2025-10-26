import React, { useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { Card, Col, Descriptions, Empty, Image, Row, Spin, Tag } from 'antd';

import { GetUserQuery } from '@/gql/query/user/getUser.generated';
type UserStatProps = {
  data: Extract<GetUserQuery['user'], { __typename?: 'User' }> | null;
};

export default function UserDoc({ data }: UserStatProps) {
  const [, setLoading] = useState<Record<string, boolean>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const newLoading = data?.kycs?.reduce(
      (acc, x) => {
        if (x.selfie?.url) acc[x.selfie.url] = true;
        if (x.ktp?.url) acc[x.ktp.url] = true;
        if (x.signature?.url) acc[x.signature.url] = true;
        if (x.passportImage?.url) acc[x.passportImage.url] = true;
        return acc;
      },
      {} as Record<string, boolean>,
    );
    if (newLoading) setLoading(newLoading);
  }, [data]);

  const renderImageCard = (title: string, url: string | undefined) => (
    <Col span={8} key={title}>
      <Card title={title} bordered={false}>
        {url ? (
          <Image.PreviewGroup>
            {!isLoaded && <Spin tip="loading" size="large" />}
            <Image onLoad={() => setIsLoaded(true)} onError={() => setIsLoaded(true)} src={url} />
          </Image.PreviewGroup>
        ) : (
          <p>No Image</p>
        )}
      </Card>
    </Col>
  );

  const renderImageRow = (x: any) => (
    <Row gutter={16} key={x.number}>
      {renderImageCard(t`Passport Image`, x.passportImage?.url)}
      {renderImageCard(t`Signature`, x.signature?.url)}
      {renderImageCard(t`Selfie`, x.selfie?.url)}
      {/*{renderImageCard('Citizen ID', x.ktp?.url)}*/}
    </Row>
  );

  const additionalInfo =
    data?.kycs
      ?.map((x, i) => [
        {
          key: `${i}-1`,
          label: t`Number`,
          children: <Tag color="green">{x.number}</Tag>,
        },
        {
          key: `${i}-2`,
          label: t`Status`,
          children: <Tag color="green">{x.thirdPartyStatus}</Tag>,
        },
      ])
      .flat() ?? [];

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexWrap: 'wrap',
          justifyContent: 'space-around',
        }}
      >
        {data?.kycs?.length === 0 ? <Empty description={t`No data`} /> : null}
        <Descriptions bordered items={additionalInfo.slice(0, 2)} />
        <br />
        {data?.kycs?.map((x) => renderImageRow(x))}
      </div>
    </div>
  );
}
