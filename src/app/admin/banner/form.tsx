import { t } from '@lingui/core/macro';

import FormBuilderModal from '@/components/form/FormBuilderModal';
import { useRouter } from '@/components/navigation';
import { useBannerCreateMutation } from '@/gql/mutation/banner/bannerCreate.generated';

export interface CreateGamificationDrawerProps {
  onClose: () => void;
}

export default function CreateBannerDrawer({ onClose }: CreateGamificationDrawerProps) {
  const [create, { loading }] = useBannerCreateMutation();
  const router = useRouter();
  return (
    <FormBuilderModal
      header={t`Create new banner`}
      items={[
        { name: 'name', placeholder: 'Name', label: t`Name`, rules: [{ required: true, message: t`required` }] },
        {
          name: 'page',
          placeholder: 'storepay://store etc..',
          label: t`Page`,
          rules: [{ required: true, message: t`required` }],
        },
        {
          name: 'expiresAt',
          label: t`Expires at`,
          type: 'datetime',
          option: { showtime: true },
          rules: [{ required: true, message: t`required` }],
        },
      ]}
      loading={loading}
      // eslint-disable-next-line  @typescript-eslint/no-explicit-any
      onSubmit={(variables: any) =>
        create({ variables: { input: variables } }).then((r) => {
          router.push(`/backoffice/banner/edit/${r.data?.bannerCreate?.id}`);
          onClose();
        })
      }
      toggle={onClose}
      submitText={t`Create`}
    />
  );
}
