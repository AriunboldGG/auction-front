'use client';

import React, { useContext, useEffect, useState } from 'react';
import { t } from '@lingui/core/macro';
import { Button, Card, Col, Row, Skeleton, Tree, TreeDataNode, TreeProps } from 'antd';

import CategoryCreateForm from '@/app/[locale]/backoffice/system/categories/addForm';
import CategoryUpdateForm from '@/app/[locale]/backoffice/system/categories/form';
import { useSaveTreeStructureMutation } from '@/gql/mutation/category/saveStructure.generated';
import { useGetCategoriesTreeQuery } from '@/gql/query/category/categoriesTree.generated';
import { HasPermissionByRoleName } from '@/utils/helper';
import { UserContext } from '@/utils/providers';

import { RoleMatrixEnums } from '../../../../../../permissions_enum';
const defaultData: TreeDataNode[] = [];

export default function Categories() {
  const [gData, setGData] = useState(defaultData);
  const { data: treeData, loading, refetch } = useGetCategoriesTreeQuery();
  const [id, setId] = useState<string | undefined>(undefined);
  const [addCategory, setAddCategory] = useState<boolean>(false);
  const [saveStructure] = useSaveTreeStructureMutation();
  const { user } = useContext(UserContext);

  useEffect(() => {
    setGData(JSON.parse(JSON.stringify(treeData?.categoriesTree || [])));
  }, [treeData?.categoriesTree]);

  const handleSelect = (keys: React.Key[]) => {
    setId(keys[0].toString());
  };

  useEffect(() => {
    saveStructure({ variables: { tree: gData } }).then(() => {
      refetch();
    });
  }, [gData]);

  const onDrop: TreeProps['onDrop'] = (info) => {
    const dropKey = info.node.key;
    const dragKey = info.dragNode.key;
    const dropPos = info.node.pos.split('-');
    const dropPosition = info.dropPosition - Number(dropPos[dropPos.length - 1]); // the drop position relative to the drop node, inside 0, top -1, bottom 1

    const loop = (
      data: TreeDataNode[],
      key: React.Key,
      callback: (node: TreeDataNode, i: number, data: TreeDataNode[]) => void,
    ) => {
      for (let i = 0; i < data.length; i++) {
        if (data[i].key === key) {
          return callback(data[i], i, data);
        }
        if (data[i].children) {
          loop(data[i].children!, key, callback);
        }
      }
    };
    const data = [...gData];

    // Find dragObject
    let dragObj: TreeDataNode;
    loop(data, dragKey, (item, index, arr) => {
      arr.splice(index, 1);
      dragObj = item;
    });

    if (!info.dropToGap) {
      // Drop on the content
      loop(data, dropKey, (item) => {
        item.children = item.children || [];
        // where to insert. New item was inserted to the start of the array in this example, but can be anywhere
        item.children.unshift(dragObj);
      });
    } else {
      let ar: TreeDataNode[] = [];
      let i: number;
      loop(data, dropKey, (_item, index, arr) => {
        ar = arr;
        i = index;
      });
      if (dropPosition === -1) {
        // Drop on the top of the drop node
        ar.splice(i!, 0, dragObj!);
      } else {
        // Drop on the bottom of the drop node
        ar.splice(i! + 1, 0, dragObj!);
      }
    }
    setGData(data);
  };

  return (
    <>
      <Row gutter={20}>
        <Col span={12}>
          {loading && <Skeleton />}
          {!loading && (
            <Card
              title={t`Categories`}
              extra={
                <div className="flex flex-row gap-3">
                  <Button onClick={() => setAddCategory(true)}>{t`Add category`}</Button>
                </div>
              }
            >
              <Tree
                className="draggable-tree"
                defaultExpandParent
                draggable={HasPermissionByRoleName(user!, [RoleMatrixEnums['Category.update']])}
                blockNode
                onSelect={(e) => handleSelect(e)}
                onDrop={onDrop}
                treeData={gData}
              />
            </Card>
          )}
        </Col>
        {!!id && (
          <Col span={12}>
            <CategoryUpdateForm id={id} refresh={refetch} />
          </Col>
        )}
      </Row>
      {addCategory && (
        <CategoryCreateForm
          refresh={() => {
            setAddCategory(false);
            refetch();
          }}
        />
      )}
    </>
  );
}
