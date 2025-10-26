import React from 'react';
import { t } from '@lingui/core/macro';
import { Alert, Card, Col, Row, Statistic } from 'antd';

import Loading from '@/app/[locale]/merchant-web/loading';
import { useLoanSummaryQuery } from '@/gql/query/loan/getLoanSummary.generated';

type Props = {
  regionId: any;
  loadingD: boolean;
};

export default function LoansDashboard({ regionId, loadingD }: Props) {
  const { data, loading, error } = useLoanSummaryQuery({ variables: { regionId } });
  const loanSummary = data?.node?.__typename === 'Region' ? data.node?.loanSummary : null;

  if (loading || loadingD) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Loading title={t`Loading data, please wait.`} />
      </div>
    );
  }

  if (error) return <Alert message="Error" description={error.message} type="error" />;

  if (!loanSummary) return null; // Handle the case when loanSummary is null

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
