// 'use client';
// import { useState } from 'react';
// import { ArrowDownOutlined, ArrowUpOutlined, CalculatorOutlined, EditOutlined } from '@ant-design/icons';
// import { t, Trans } from '@lingui/core/macro';
// import { Button, Skeleton } from 'antd';
// import { useParams } from '@/components/navigation';
//
// import FormBuilderModal from '@/components/form/FormBuilderModal';
// import Link from '@/components/link';
// import PageHeader from '@/components/template/common/PageHeader';
// import { GamificationGoal } from '@/gql/graphql';
// import { useGamifciationRecalibrateMutation } from '@/gql/mutation/gamification/recalibrate.generated';
// import { formatMoney } from '@/utils/helpers';
//
// import Chart from './Chart';
//
// export default function GamificationDetails() {
//   const { id } = useParams<{ id: string }>();
//   const { data, loading, refetch } = useGamificationDashboardQuery({ variables: { id: id as string } });
//   const currentCycle = data?.gamification?.__typename === 'Gamification' && data?.gamification?.goals?.[0]?.currentCycle;
//   const prevCycle = data?.gamification?.__typename === 'Gamification' && data?.gamification?.goals?.[0]?.prevCycle;
//   const { data: cycleData, refetch: refetchDashboard } = useGamificationDashboardForCycleQuery({
//     variables: {
//       id: id as string,
//       cycle: currentCycle as string,
//       prevCycle: prevCycle as string,
//     },
//     skip: !prevCycle || !currentCycle,
//   });
//
//   const g = data?.gamification;
//   if (g?.__typename !== 'Gamification') {
//     if (loading) return <Skeleton />;
//     return null;
//   }
//
//   const gd = cycleData?.gamification?.__typename === 'Gamification' ? cycleData?.gamification : undefined;
//
//   return (
//     <>
//       <PageHeader
//         hasBackBtn
//         title={t`Gamification details: ${g?.name}`}
//         rightSection={[
//           g?.goals.length > 0 && (
//             <RecalibrateButton
//               afterRecalibrate={() => {
//                 refetch();
//                 refetchDashboard();
//               }}
//               key="rc"
//               goals={g?.goals}
//             />
//           ),
//           <Link key="link" className="cody-btn cody-btn-primary" href={`/${locale}website/promo/gamification/${id}/edit`}>
//             <EditOutlined /> {t`Edit ${t`gamification`}`}
//           </Link>,
//         ]}
//       />
//       <div>
//         <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-3">
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8  2xl:col-span-2">
//             <div className="mb-4 flex items-center justify-between">
//               <div className="flex-shrink-0">
//                 <span className="text-gray-900 text-2xl font-bold leading-none sm:text-3xl">{g.progresses.totalCount}</span>
//                 <h3 className="text-gray-500 text-base font-normal">
//                   {t`Current cycle`}: {g.goals.map((x) => x.currentCycle)}
//                 </h3>
//               </div>
//             </div>
//             <Chart dashboard={gd?.goalsReached.metrics} />
//           </div>
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8 ">
//             <div className="mb-4 flex items-center justify-between">
//               <div>
//                 <h3 className="text-gray-900 mb-2 text-xl font-bold">{t`Latest progress`}</h3>
//                 <span className="text-gray-500 text-base font-normal">
//                   <Trans>This is a list of latest transactions</Trans>
//                 </span>
//               </div>
//               <div className="flex-shrink-0">
//                 <Link
//                   href={`progress?sm={"date":"desc"}&fm={"cycle":{"filterType":"text","type":"equals","filter":"${currentCycle}"}}`}
//                   className="text-cyan-600 hover:bg-gray-100 rounded-lg p-2 text-sm font-medium"
//                 >
//                   {t`View all`}
//                 </Link>
//               </div>
//             </div>
//             <div className="mt-8 flex flex-col">
//               <div className="overflow-x-auto rounded-lg">
//                 <div className="inline-block min-w-full align-middle">
//                   <div className="overflow-hidden shadow sm:rounded-lg">
//                     <table className="divide-gray-200 min-w-full divide-y">
//                       <thead className="bg-gray-50">
//                         <tr>
//                           <th scope="col" className="text-gray-500 p-4 text-left text-xs font-medium uppercase tracking-wider">
//                             {t`Transaction`}
//                           </th>
//                           <th scope="col" className="text-gray-500 p-4 text-left text-xs font-medium uppercase tracking-wider">
//                             {t`Date`}
//                           </th>
//                           <th scope="col" className="text-gray-500 p-4 text-left text-xs font-medium uppercase tracking-wider">
//                             {t`Amount`}
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="bg-white">
//                         {g.progresses.nodes.map((p) => (
//                           <tr key={p.id}>
//                             <td className="text-gray-900 whitespace-nowrap p-4 text-sm font-normal">
//                               Order:{' '}
//                               <span className="font-semibold">{p.target?.__typename === 'Order' ? p.target.number : ''}</span>
//                             </td>
//                             <td className="text-gray-500 whitespace-nowrap p-4 text-sm font-normal">{p.date}</td>
//                             <td className="text-gray-900 whitespace-nowrap p-4 text-sm font-semibold">
//                               <div>
//                                 {formatMoney(p.amount)}{' '}
//                                 <sup className="text-green-400 text-xs">
//                                   {formatMoney(p.amountChange)}
//                                   <ArrowUpOutlined />
//                                 </sup>
//                               </div>
//                               <div>
//                                 {formatMoney(p.percentage, '%')}
//                                 <sup className="text-green-400 text-xs">
//                                   {formatMoney(p.percentageChange, '%')}
//                                   <ArrowUpOutlined />
//                                 </sup>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8 ">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <span className="text-gray-900 text-2xl font-bold leading-none sm:text-3xl">{gd?.participating?.totalCount}</span>
//                 <h3 className="text-gray-500 text-base font-normal">{t`Participating in this cycle`}</h3>
//               </div>
//               <UpDownTrend current={gd?.participating?.totalCount} prev={gd?.participatingPrev?.totalCount} />
//             </div>
//           </div>
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8 ">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <span className="text-gray-900 text-2xl font-bold leading-none sm:text-3xl">{gd?.goalsReached?.totalCount}</span>
//                 <h3 className="text-gray-500 text-base font-normal">{t`Goals reached`}</h3>
//               </div>
//               <UpDownTrend current={gd?.goalsReached?.totalCount} prev={gd?.goalsReachedPrev?.totalCount} />
//             </div>
//           </div>
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8 ">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <span className="text-gray-900 text-2xl font-bold leading-none sm:text-3xl">
//                   <Trans>385</Trans>
//                 </span>
//                 <h3 className="text-gray-500 text-base font-normal">
//                   <Trans>User signups this week</Trans>
//                 </h3>
//               </div>
//               <div className="text-red-500 ml-5 flex w-0 flex-1 items-center justify-end text-base font-bold">
//                 -2.7%
//                 <ArrowDownOutlined />
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="my-4 grid grid-cols-1 gap-4 2xl:grid-cols-2">
//           <div className="mb-4 h-full rounded-lg bg-white p-4 shadow sm:p-6">
//             <div className="mb-4 flex items-center justify-between">
//               <h3 className="text-gray-900 text-xl font-bold leading-none">{t`Leaders`}</h3>
//               <Link
//                 href={`progress?type=unique&fm={"cycle":{"filterType":"text","type":"equals","filter":"${currentCycle}"}}&sm={"percentage":"desc"}`}
//                 className="text-cyan-600 hover:bg-gray-100 inline-flex items-center rounded-lg p-2 text-sm font-medium"
//               >
//                 {t`View all`}
//               </Link>
//             </div>
//             <div className="flow-root">
//               <ul role="list" className="divide-gray-200 list-none divide-y p-0">
//                 {gd?.participating?.nodes?.map((p, idx) => (
//                   <li className="py-2" key={p.id || idx}>
//                     <div className="flex items-center space-x-4">
//                       <div className="min-w-0 flex-1">
//                         <p className="text-gray-900 mb-1 truncate text-sm font-medium">
//                           {p.owner.__typename === 'User' && <>{`${p.owner.firstName || 'No name'} ${p.owner.lastName || ''}`}</>}
//                           {p.owner.__typename === 'Vendor' && <>{p.owner.name}</>}
//                         </p>
//                         <p className="text-gray-500 mb-0 truncate text-sm">
//                           {p.owner.__typename === 'User' && <a>{p.owner.login}</a>}
//                           {p.owner.__typename === 'Vendor' && <a>{p.owner.register}</a>}
//                         </p>
//                       </div>
//                       <div className="text-gray-900 inline-flex items-center text-base font-semibold">
//                         {formatMoney(p.percentage, '%')}
//                       </div>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//           <div className="rounded-lg bg-white p-4 shadow sm:p-6 xl:p-8 ">
//             <div className="mb-4 flex items-center justify-between">
//               <h3 className="text-gray-900 text-xl font-bold leading-none">
//                 <Trans>Latest actions</Trans>
//               </h3>
//               <a href="#" className="text-cyan-600 hover:bg-gray-100 inline-flex items-center rounded-lg p-2 text-sm font-medium">
//                 {t`View all`}
//               </a>
//             </div>
//             <div className="block w-full overflow-x-auto">
//               {/*<table className="w-full border-collapse items-center bg-transparent">*/}
//               {/*  <thead>*/}
//               {/*    <tr>*/}
//               {/*      <th className="whitespace-nowrap border-l-0 border-r-0 bg-gray-50 px-4 py-3 text-left align-middle text-xs font-semibold uppercase text-gray-700">*/}
//               {/*        Action*/}
//               {/*      </th>*/}
//               {/*      <th className="whitespace-nowrap border-l-0 border-r-0 bg-gray-50 px-4 py-3 text-left align-middle text-xs font-semibold uppercase text-gray-700">*/}
//               {/*        Amount*/}
//               {/*      </th>*/}
//               {/*      <th className="min-w-140-px whitespace-nowrap border-l-0 border-r-0 bg-gray-50 px-4 py-3 text-left align-middle text-xs font-semibold uppercase text-gray-700" />*/}
//               {/*    </tr>*/}
//               {/*  </thead>*/}
//               {/*  <tbody className="divide-y divide-gray-100">*/}
//               {/*    /!**!/*/}
//               {/*    <tr className="text-gray-500">*/}
//               {/*      <th className="whitespace-nowrap border-t-0 p-4 px-4 text-left align-middle text-sm font-normal">*/}
//               {/*        Create wallet*/}
//               {/*      </th>*/}
//               {/*      <td className="whitespace-nowrap border-t-0 p-4 px-4 align-middle text-xs font-medium text-gray-900">*/}
//               {/*        301,245 ₮*/}
//               {/*      </td>*/}
//               {/*      <td className="whitespace-nowrap border-t-0 p-4 px-4 align-middle text-xs"><Trans>2013/3q</Trans></td>*/}
//               {/*    </tr>*/}
//               {/*    /!**!/*/}
//               {/*  </tbody>*/}
//               {/*</table>*/}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
//
// type Goal = Pick<GamificationGoal, 'id' | 'name' | 'type' | 'preferences' | 'prevCycles' | 'currentCycle'>;
//
// function RecalibrateButton({ goals, afterRecalibrate }: { goals: Goal[]; afterRecalibrate: () => void }) {
//   const [recalibrate, { loading }] = useGamifciationRecalibrateMutation();
//   const [open, setOpen] = useState(false);
//
//   return (
//     <>
//       <Button type="primary" icon={<CalculatorOutlined />} onClick={() => setOpen(true)}>
//         {t`Recalibrate`}
//       </Button>
//       {open && (
//         <FormBuilderModal
//           header={t`Recalibrate`}
//           values={{ goalId: goals[0].id, cycle: goals[0].currentCycle === '0' ? 'no_cycle' : goals[0].currentCycle }}
//           items={[
//             {
//               name: 'goalId',
//               label: t`Goal`,
//               type: 'select',
//               options: goals.map((g) => ({ value: g.id, label: `${g.name} - ${g.type}` })),
//               rules: [{ required: true }],
//             },
//             {
//               name: 'cycle',
//               label: t`Cycle`,
//               placeholder: 'Example: 2023/8m, 2023/4q etc',
//               type: 'select',
//               options: [
//                 {
//                   value: goals[0].currentCycle === '0' ? 'no_cycle' : goals[0].currentCycle,
//                   label: goals[0].currentCycle === '0' ? 'no cycle' : goals[0].currentCycle,
//                 },
//                 ...goals[0].prevCycles.map((c) => ({ value: c, label: c })),
//               ],
//               rules: [
//                 { required: true, message: t`required` },
//                 { pattern: /^(no_cycle)|(\d{4}(?:\/\d{1,3}[mqwd])?)$/, message: t`Invalid cycle` },
//               ],
//             },
//           ]}
//           loading={loading}
//           toggle={() => setOpen(false)}
//           onSubmit={(variables) =>
//             recalibrate({ variables: variables }).then(() => {
//               setOpen(false);
//               afterRecalibrate();
//             })
//           }
//         />
//       )}
//     </>
//   );
// }
//
// function UpDownTrend({ current, prev }: { current?: number; prev?: number }) {
//   const diff = diffInPercent(current, prev);
//   if (diff === 0) return null;
//   return (
//     <div
//       className={`ml-5 flex w-0 flex-1 items-center justify-end text-base font-bold ${
//         diff < 0 ? 'text-red-500' : 'text-green-500'
//       }`}
//     >
//       {formatMoney(diff, '')}% {diff > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
//     </div>
//   );
// }
//
// function diffInPercent(a?: number, b?: number) {
//   if (!a) return 0;
//   if (!b || b === 0) return 100;
//   return ((a - b) / b) * 100;
// }
export default function Page() {
  return <div>Gamification detail page</div>;
}
