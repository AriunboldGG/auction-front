'use client';
import { useState } from 'react';
import Chart from 'react-apexcharts';

import { InnerLoader } from '@/components/template/common/Loader';
import Panel from '@/components/template/common/Panel';

const series = {
  options: {
    chart: {
      id: 'basic-bar',
    },
    xaxis: {
      categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999],
    },
  },
  series: [
    {
      name: 'series-1',
      data: [30, 40, 45, 50, 49, 60, 70, 91],
    },
  ],
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  setTimeout(() => {
    setLoading(false);
  }, 2000);
  return (
    <>
      <div className="flex flex-row gap-5">
        <div className="w-1/2">
          <Panel title="Panel title">
            {loading && <InnerLoader />}
            <Chart series={series.series} options={series.options} type="bar" />
          </Panel>
        </div>
        <div className="w-1/2">
          <Panel title="Panel title">
            {loading && <InnerLoader />}
            <Chart series={series.series} options={series.options} type="line" />
          </Panel>
        </div>
      </div>
    </>
  );
}
