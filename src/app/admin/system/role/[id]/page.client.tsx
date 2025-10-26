'use client';
import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { t } from '@lingui/core/macro';
import { Button, Card, Checkbox, Col, Form, Input, List, notification, Row, Skeleton } from 'antd';
import { includes, remove } from 'lodash';

import UserListByUserRole from '@/app/[locale]/backoffice/system/role/userList';
import { useParams, useRouter } from '@/components/navigation';
import PageHeader from '@/components/template/common/PageHeader';
import { useUserRoleUpdateMutation } from '@/gql/mutation/userRole/userRoleUpdate.generated';
import { useGetPermissionsQuery } from '@/gql/query/userRole/permissions.generated';
import { useGetUserRoleQuery } from '@/gql/query/userRole/userRole.generated';
import { required } from '@/utils/rules';

export default function UserRole() {
  const [form] = Form.useForm();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: permissionData, loading: permissionLoading } = useGetPermissionsQuery();
  const [roles, setRoles] = useState<string[]>([]);
  const [filteredPermissions, setFilteredPermissions] = useState(permissionData?.backofficePermissions);

  const { data, loading, refetch } = useGetUserRoleQuery({ variables: { id: id } });
  const [update, { loading: updating }] = useUserRoleUpdateMutation();

  const isChecked = (role: string): boolean => includes(roles, role);

  const handleCheck = (role: string) => {
    if (includes(roles, role)) {
      const newRoles = JSON.parse(JSON.stringify(roles));
      remove(newRoles, (r) => r === role);
      setRoles(newRoles);
    } else {
      setRoles([...roles, role]);
    }
  };

  useEffect(() => {
    setFilteredPermissions(permissionData?.backofficePermissions);
  }, [permissionData]);

  useEffect(() => {
    if (data?.userRole?.__typename !== 'UserRole') return;
    setRoles(data?.userRole?.roles || []);
  }, [data?.userRole]);

  if (loading) return <Skeleton />;

  return (
    <>
      <PageHeader title={t`Edit user role`} hasBackBtn />
      <Row gutter={20}>
        <Col sm={24} xl={12} xxl={8}>
          <Form
            form={form}
            key={data!.userRole?.id}
            initialValues={data!.userRole}
            layout="vertical"
            onFinish={(values) => {
              if (!data?.userRole?.id) return;
              update({ variables: { input: { id: data.userRole.id, name: values.name, roles: roles } } }).then(() => {
                notification.success({ message: t`User role updated` });
                refetch();
              });
            }}
          >
            <Card className="mb-4">
              <Form.Item name="name" label={t`Name`} rules={[required]}>
                <Input />
              </Form.Item>
              <div className="flex flex-row justify-end gap-2">
                <Button loading={updating} onClick={() => router.push('/backoffice/system/role')}>{t`Cancel`}</Button>
                <Button type="primary" loading={updating} onClick={() => form.submit()}>{t`Save`}</Button>
              </div>
            </Card>
            <Card className="mb-4" loading={permissionLoading}>
              <Input
                placeholder={t`Search`}
                suffix={<FaSearch />}
                onChange={({ target }) => {
                  if (target.value === '') {
                    setFilteredPermissions(permissionData?.backofficePermissions);
                  } else {
                    const permissions = permissionData?.backofficePermissions.filter((item: any) => {
                      if (item.subject.includes(target.value)) return item;
                    });
                    setFilteredPermissions(permissions);
                  }
                }}
              />
              <List
                className="mt-4"
                itemLayout="horizontal"
                dataSource={filteredPermissions}
                renderItem={(item: any, index) => (
                  <List.Item
                    key={index}
                    extra={
                      <div className="flex flex-row gap-1">
                        {item?.actions.map((action: string, rIndex: number) => (
                          <Checkbox
                            checked={isChecked(`${item?.subject}.${action}`)}
                            key={rIndex}
                            onClick={() => handleCheck(`${item?.subject}.${action}`)}
                          >
                            {action}
                          </Checkbox>
                        ))}
                      </div>
                    }
                  >
                    <List.Item.Meta className="px-4" title={item?.subject}></List.Item.Meta>
                  </List.Item>
                )}
              />
            </Card>
          </Form>
        </Col>
        <Col sm={24} xl={12} span={12} xxl={16}>
          <UserListByUserRole id={id} />
        </Col>
      </Row>
    </>
  );
}
