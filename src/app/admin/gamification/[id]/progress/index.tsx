// import { useParams, useSearchParams } from 'react-router-dom';
// import { ICellRendererParams, ValueFormatterParams } from '@ag-grid-community/core';
// import { ReloadOutlined } from '@ant-design/icons';
// import { t } from '@lingui/core/macro';
// import { Button, Select } from 'antd';
// import GraphGrid, { GraphQuery } from 'components/AgGrid/GraphGrid';
// import PageHeader from 'components/PageHeader';
// import gql from 'graphql-tag';
// import { formatMoney } from 'utils/shoppy';
//
// export default function GamificationProgress() {
//   const params = useParams<{ id: string }>();
//   const [searchParams, setSearch] = useSearchParams();
//
//   return (
//     <PageHeader
//       backLink={`/website/promo/gamification/${params.id}`}
//       title={t`progress`}
//       extra={
//         <>
//           <Select
//             className="w-48"
//             value={searchParams.get('type') || ''}
//             onChange={(value) =>
//               setSearch((pv) => {
//                 if (value) pv.set('type', value);
//                 else pv.delete('type');
//                 return pv;
//               })
//             }
//             options={[
//               { value: '', label: t`All progress` },
//               { value: 'unique', label: t`Unique by owner` },
//             ]}
//           />
//           <Button onClick={window.reload} icon={<ReloadOutlined />} />
//         </>
//       }
//     >
//       <GraphGrid
//         colState="goal.progresses.nodes"
//         key={searchParams.get('type')}
//         keyMap={{ owner: 'user', target: 'order' }}
//         graphQuery={generateGraphQuery(params.id as string, searchParams.get('type') === 'unique')}
//         parseResponse={(d) => ({ rows: d.data.gamification.progresses.nodes, total: d.data.gamification.progresses.totalCount })}
//         columnDefs={[
//           {
//             field: 'owner',
//             graph: 'owner { id ...on Vendor { id name register } ...on User{ id email mobile firstName }}',
//             cellClass: 'fw',
//             cellRenderer: OwnerRenderer,
//           },
//           { field: 'goal.name', graph: 'goal {id name}' },
//           { field: 'amount', graph: 'amount goal {id type}', type: ['number'], valueFormatter: GoalBasedValueFormatted },
//           { field: 'percentage', type: 'number', cellRenderer: ProgressRenderer, headerName: t`Progress` },
//           { field: 'amountChange', type: ['number'], valueFormatter: GoalBasedValueFormatted },
//           { field: 'percentageChange', type: 'number' },
//           { field: 'cycle', headerName: t`Cycle` },
//           {
//             field: 'target',
//             graph: 'target { id ...on Order { id number total } }',
//             cellClass: 'fw',
//             cellRenderer: OrderRender,
//           },
//           { field: 'date', type: 'date', headerName: t`Date` },
//           { field: 'createdAt', type: 'date', cellClass: 'disabled', headerName: t`Created at` },
//           { field: 'updatedAt', type: 'date', cellClass: 'disabled', headerName: t`Updated at` },
//         ]}
//       />
//     </PageHeader>
//   );
// }
//
// const GoalBasedValueFormatted = ({ value, data }: ValueFormatterParams) => {
//   if (data.goal?.type === 'Gamification::Goal::OrderTotal') return formatMoney(value);
//   return value;
// };
//
// function generateGraphQuery(goalId: string, isUnique = false): GraphQuery {
//   return (request, filter, sort, columns) => ({
//     query: gql`
//       query goal($id: ID!, $first: Int, $offset: Int, $sort: SortFilter, $filter: GamificationProgressFilter) {
//         gamification: node(id: $id) {
//           ...on Gamification {
//             id
//             progresses(first: $first, offset: $offset, sort: $sort, filter: $filter){
//               totalCount ${request.startRow! > 0 ? '@include(if: false)' : ''}
//               nodes {
//                 id
//                 ${columns.join()}
//               }
//             }
//           }
//         }
//       }
//     `,
//     variables: {
//       filter: { ...filter, lastRecords: isUnique },
//       sort,
//       id: goalId,
//       offset: request.startRow,
//       first: request.endRow! - request.startRow!,
//     },
//     fetchPolicy: 'network-only',
//   });
// }
//
// function ProgressRenderer({ value }: ICellRendererParams) {
//   return (
//     <div className="w-full text-right">
//       {value}%
//       <div className="bg-gray-200 h-2.5 w-full rounded-full">
//         <div className="bg-blue-400 h-2.5 rounded-full" style={{ width: `${value > 100 ? 100 : value}%` }} />
//       </div>
//     </div>
//   );
// }
//
// function OwnerRenderer({ value }: ICellRendererParams) {
//   return (
//     <div className="p-1">
//       <p className="mb-1 mt-3 text-sm font-semibold leading-none">{value.firstName || value.name}</p>
//       <p className="mb-3 text-xs font-normal">{value.register || value.email || value.mobile}</p>
//     </div>
//   );
// }
//
// function OrderRender({ value }: ICellRendererParams) {
//   return (
//     <div className="p-1">
//       <p className="mb-1 mt-3 text-sm font-semibold leading-none">{value.number}</p>
//       <p className="mb-3 text-xs font-normal">{formatMoney(value.total)}</p>
//     </div>
//   );
// }
export default function Progress() {
  return <div>Progress</div>;
}
