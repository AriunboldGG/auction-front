import React from 'react';
import { t } from '@lingui/core/macro';
import { Input, List } from 'antd';

import Panel from '@/components/template/common/Panel';
import { GetRegionsQuery, useGetRegionsQuery } from '@/gql/query/region/regions.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type Props = {
  currentRegionId: string | undefined;
  onClickRegion: (user: GetRegionsQuery['regions']['nodes'][0]) => void;
};

export default function RegionList({ currentRegionId, onClickRegion }: Props) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data: regionData, loading: fetching } = useGetRegionsQuery({
    variables: { name: debouncedSearch },
    fetchPolicy: 'network-only',
  });
  return (
    <Panel hasHeader title={t`Choose region`}>
      <div className="mb-10">
        <Input onChange={(event) => setSearch(event.target.value)} type="text" placeholder="Mongolia..." />
      </div>
      <List
        className="-my-4"
        dataSource={regionData?.regions.nodes || []}
        itemLayout="horizontal"
        loading={fetching}
        renderItem={(item, index) => (
          <List.Item
            key={index}
            className={`-mx-4 cursor-pointer hover:bg-gray ${currentRegionId === item.id ? 'bg-gray' : ''}`}
            onClick={() => onClickRegion(item)}
          >
            <List.Item.Meta className="px-4" title={item.name} description={item.country}></List.Item.Meta>
          </List.Item>
        )}
      ></List>
    </Panel>
  );
}
