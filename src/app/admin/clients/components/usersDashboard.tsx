import React from 'react';
import { t } from '@lingui/core/macro';
import { Alert, Card, Col, Row, Statistic } from 'antd';
import Cookie from 'js-cookie';

import Loading from '@/app/[locale]/merchant-web/loading';
import { useUserSummaryQuery } from '@/gql/query/user/getUserSummary.generated';

type Props = {
  loadingD: boolean;
};

export default function UsersDashboard({ loadingD }: Props) {
  const { data, loading, error } = useUserSummaryQuery({ variables: { regionId: Cookie.get('SP-REGION-ID') as string } });
  const userSummary = data?.region?.__typename === 'Region' ? data.region?.userSummary : null;

  if (loading || loadingD) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Loading title={t`Loading data, please wait.`} />
      </div>
    );
  }

  if (error) return <Alert message="Error" description={error.message} type="error" />;

  if (!userSummary) return null; // Handle the case when loanSummary is null
  // TODO: Lets implement user dashboard here.
  return (
    <div>
      <div className="pb-4">
        <Row gutter={[16, 24]} justify="center" align="middle">
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Total users`} //Нийт хэрэглэгчдийн тоо
                value={userSummary?.allActiveUsers ?? 0}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Verified users`} //Нийт баталгаажсан хэрэглэгчдийн тоо
                value={userSummary?.allVerifiedUser ?? 0}
                valueStyle={{ color: 'green', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Rejected users`} //Нийт татгалзсан хэрэглэгчдийн тоо
                value={userSummary?.allRejectedUsers ?? 0}
                valueStyle={{ color: 'red', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Requested users`} //Нийт зөвшөөрөл хүссэн хэрэглэгчдийн тоо
                value={userSummary?.allRequestedUsers ?? 0}
                valueStyle={{ color: '#f36c03', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Auto rejected users`} //Нийт авто татгалзсан хэрэглэгчдийн тоо
                value={userSummary?.allAutoRejectedUsers ?? 0}
                valueStyle={{ color: '#f33273', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`All b2b users`} //Нийт B2B хэрэглэгчдийн тоо
                value={userSummary?.allB2bUsers ?? 0}
                valueStyle={{ color: 'blue', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
