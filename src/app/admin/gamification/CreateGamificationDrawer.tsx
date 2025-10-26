'use client';

import { t } from '@lingui/core/macro';

import FormBuilderModal from '@/components/form/FormBuilderModal';
import { useRouter } from '@/components/navigation';
import { useGamificationCreateMutation } from '@/gql/mutation/gamification/gamificationCreate.generated';

export interface CreateGamificationDrawerProps {
  onClose: () => void;
}

export default function CreateGamificationDrawer({ onClose }: CreateGamificationDrawerProps) {
  const [create, { loading }] = useGamificationCreateMutation();
  const router = useRouter();

  return (
    <FormBuilderModal
      header={t`Create new gamification`}
      items={[
        { name: 'name', label: t`Name`, rules: [{ required: true, message: t`required` }] },
        { name: 'startsAt', label: t`Start at`, type: 'datetime' },
        { name: 'expiresAt', label: t`Expire at`, type: 'datetime' },
      ]}
      loading={loading}
      // eslint-disable-next-line  @typescript-eslint/no-explicit-any
      onSubmit={(variables: any) =>
        create({ variables: { input: variables } }).then((r) => {
          router.push(`/backoffice/gamification/${r.data?.gamificationCreate?.id}/edit`);
          onClose();
        })
      }
      toggle={onClose}
      submitText={t`Create`}
    />
  );
}
