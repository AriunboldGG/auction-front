import React, { useRef, useState } from 'react';
import { RiFileAddFill } from 'react-icons/ri';
import { gql } from '@apollo/client';
import { t } from '@lingui/core/macro';
import { Button, Input, message } from 'antd';

import GraphGrid, { GraphQuery } from '@/components/ag-grid/GraphGrid';
import PageHeader from '@/components/template/common/PageHeader';
import { useSpcUpdateRateMutation } from '@/gql/mutation/spc/spc_update_rate.generated';

// Generate Graph Query
const generateGraphQuery: GraphQuery = (request, columns, filter) => ({
  query: gql`
    query getCurrencies($first: Int, $offset: Int, $filter: CurrencyRateFilter, $sort: SortFilter) {
      currencies(first: $first, offset: $offset, filter: $filter, sort: $sort) {
        totalCount
        nodes {
          user {
            phone
            username
          }
          currency
          baseCurrency
          updatedDate
          price
        }
      }
    }
  `,
  variables: {
    offset: request.startRow,
    first: request.endRow! - request.startRow!,
    filter: filter,
  },
  fetchPolicy: 'network-only',
});

export default function SpcRatePage() {
  const [price, setPrice] = useState<number | undefined>(undefined);
  // const [marketData, setMarketData] = useState(null);
  const [update, { loading }] = useSpcUpdateRateMutation();

  // Create a ref for the GraphGrid or AG Grid
  const requestGrid = useRef<any>(null);

  // Reload function to refresh the grid
  const reload = () => {
    requestGrid.current?.api?.refreshServerSide({ purge: true });
  };

  // Handle Update Rate
  const handleUpdateRate = async () => {
    if (!price) {
      message.error('Please enter a valid price.');
      return;
    }

    try {
      const response = await update({
        variables: {
          price, // Use the price from state
        },
      });

      // Reload grid after successful update
      reload();

      // @ts-ignore
      message.success(`Rate updated successfully. New price: ${response.data.spcUpdateRate.price}`);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update rate';
      message.error(errorMessage);
    }
  };
  // const fetchMarketData = async () => {
  //   try {
  //     const response = await fetch('https://www.coinhub.mn/api/v2/peatio/public/markets/spcmnt/tickers', {
  //       method: 'GET', // Use GET or the appropriate method
  //       headers: {
  //         'Content-Type': 'application/json', // Adjust based on the API's requirement
  //       },
  //     });
  //
  //     if (!response.ok) {
  //       throw new Error('Network response was not ok');
  //     }
  //
  //     const data = await response.json(); // Parse the JSON from the response
  //     return data; // Return the data for further use
  //   } catch (error) {
  //     console.error('Error fetching market data:', error);
  //     return null; // Return null or handle the error as needed
  //   }
  // };
  //
  // useEffect(() => {
  //   const getData = async () => {
  //     const data = await fetchMarketData();
  //     if (data) {
  //       setMarketData(data); // Set the fetched data to state
  //     }
  //   };
  //
  //   getData();
  // }, []);

  return (
    <>
      <PageHeader
        title={t`SPC Price`}
        rightSection={
          <div className="flex flex-row gap-2">
            <Input
              type="number"
              placeholder="Enter new price"
              value={price === undefined ? '' : price}
              onChange={(e) => setPrice(parseFloat(e.target.value))}
              style={{ width: 150 }}
            />
            <Button icon={<RiFileAddFill />} onClick={handleUpdateRate} type="primary" loading={loading}>
              {t`Update`}
            </Button>
          </div>
        }
      />
      {/*<div>*/}
      {/*  <h1>Market Data</h1>*/}
      {/*  {marketData ? <pre>{JSON.stringify(marketData, null, 2)}</pre> : <p>Loading...</p>}*/}
      {/*</div>*/}
      {/* Attach the requestGrid ref to the GraphGrid component */}
      <GraphGrid
        colState="spc_rates.all"
        rowHeight={40}
        graphQuery={generateGraphQuery}
        ref={requestGrid} // Attach ref here
        parseResponse={(d) => ({
          rows: d.data?.currencies.nodes.map((node: any, index: number) => ({
            ...node,
            id: index + 1,
          })),
          total: d.data?.currencies.totalCount,
        })}
        pagination={true}
        paginationPageSize={20}
        columnDefs={[
          {
            headerName: 'No',
            field: 'id',
            width: 100,
            filter: false,
          },
          {
            headerName: t`Phone`,
            field: 'user.phone',
            cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
            filter: false,
          },
          {
            headerName: t`Username`,
            field: 'user.username',
            filter: false,
          },
          {
            headerName: t`Price`,
            field: 'price',
            cellStyle: { textAlign: 'center', color: 'black', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
            filter: false,
          },
          {
            headerName: t`Currency`,
            field: 'currency',
            filter: false,
          },
          {
            headerName: t`Base currency`,
            field: 'baseCurrency',
            filter: false,
          },
          {
            headerName: t`Updated at`,
            field: 'updatedDate',
            cellStyle: { textAlign: 'center', color: 'green', fontWeight: 'bold', borderRight: '1px solid #f0f0f0' },
            filter: false,
          },
        ]}
      />
    </>
  );
}
