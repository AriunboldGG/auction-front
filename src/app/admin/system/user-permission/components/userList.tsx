import React from 'react';
import Avatar from 'react-avatar';
import { t } from '@lingui/core/macro';
import { Input, List } from 'antd';

import Panel from '@/components/template/common/Panel';
import {
  SearchUserForPermissionQuery,
  useSearchUserForPermissionQuery,
} from '@/gql/query/user/searchUserForPermission.generated';
import { useDebounce } from '@/utils/helper/useDebounce';

type Props = {
  currentUserId: string | undefined;
  onClickUser: (user: SearchUserForPermissionQuery['users']['nodes'][0]) => void;
};

export default function UserList({ currentUserId, onClickUser }: Props) {
  const [search, setSearch] = React.useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data: userData, loading: fetching } = useSearchUserForPermissionQuery({
    variables: { email: debouncedSearch },
    fetchPolicy: 'network-only',
  });
  return (
    <Panel hasHeader title={t`Choose user`}>
      <div className="mb-10">
        <Input onChange={(event) => setSearch(event.target.value)} type="email" placeholder="john@example.com" />
      </div>
      <List
        className="-my-4"
        dataSource={userData?.users.nodes || []}
        itemLayout="horizontal"
        loading={fetching}
        renderItem={(item, index) => (
          <List.Item
            key={index}
            className={`-mx-4 cursor-pointer hover:bg-gray ${currentUserId === item.id ? 'bg-gray' : ''}`}
            onClick={() => onClickUser(item)}
          >
            <List.Item.Meta
              className="px-4"
              title={`${item.firstName} ${item.lastName}`}
              description={`${item.email} - ${item.phone}`}
              avatar={
                <Avatar
                  color="#818386"
                  name={`${item.firstName} ${item.lastName}`}
                  size="40"
                  round
                  textSizeRatio={3}
                  maxInitials={2}
                />
              }
            ></List.Item.Meta>
          </List.Item>
        )}
      ></List>
    </Panel>
  );
}
