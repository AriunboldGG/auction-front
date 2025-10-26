import { useGenerateLoanReportMutation } from '@/gql/mutation/report/generateLoanReport.generated';

export const useReportGenerate = ({ refetch }: { refetch?: () => void }) =>
  useGenerateLoanReportMutation({
    update: (cache, result) => {
      const d = result.data?.generateLoanReport;
      if (!d) return;
      if (d.file) {
        window.open(d.file, '_blank');
        cache.modify({
          fields: {
            jobLogs(existingRefs = []) {
              return { ...existingRefs, edges: [{ __typename: 'JobLogEdge', node: d }, ...existingRefs.edges] };
            },
          },
        });
      } else return refetch?.();
    },
  });
