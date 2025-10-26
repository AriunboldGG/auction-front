import React from 'react';
import { t } from '@lingui/core/macro';
import { Card, Col, Row, Statistic } from 'antd';

import { GetUserQuery } from '@/gql/query/user/getUser.generated';

type Props = {
  user: GetUserQuery['user'];
};

export default function UserLoansDashboard({ user }: Props) {
  const { loanSummary } = user?.__typename === 'User' ? user : { loanSummary: null };
  return (
    <div>
      <div className="pb-4">
        <Row gutter={[16, 24]} justify="center" align="middle">
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Total loans`}
                value={loanSummary?.totalLoan ?? 0}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Active loans`}
                value={loanSummary?.activeLoan ?? 0}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Closed loans`}
                value={loanSummary?.closedLoan ?? 0}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Total loan amount`}
                value={Math.floor(loanSummary?.totalLoanAmount ?? 0)}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
                suffix="₮"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Total normal loans`}
                value={loanSummary?.totalQualityNormal ?? 0}
                valueStyle={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card bordered={true}>
              <Statistic
                title={t`Total overdue loans`}
                value={loanSummary?.totalQualityOverdue ?? 0}
                valueStyle={{ color: 'red', fontWeight: 'bold', fontSize: 16 }}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
