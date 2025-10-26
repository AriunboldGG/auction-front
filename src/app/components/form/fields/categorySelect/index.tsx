/* Choose specific vendor, not merchant of website */

import * as React from 'react';
import { useEffect, useState } from 'react';
import { Skeleton, Tree, TreeDataNode, TreeProps } from 'antd';

import { useGetCategoriesTreeQuery } from '@/gql/query/category/categoriesTree.generated';

type CategoryFieldType = TreeProps;

const defaultData: TreeDataNode[] = [];

export function CategoryField({ ...rest }: CategoryFieldType) {
  const [gData, setGData] = useState(defaultData);
  const { data: treeData } = useGetCategoriesTreeQuery();

  useEffect(() => {
    setGData(JSON.parse(JSON.stringify(treeData?.categoriesTree || [])));
  }, [treeData?.categoriesTree]);

  if (gData.length === 0) return <Skeleton />;

  return <Tree blockNode treeData={gData} {...rest} />;
}

// import * as React from 'react';
// import { useEffect, useState } from 'react';
// import { Skeleton, Select } from 'antd';
// import { useGetCategoriesTreeQuery } from '@/gql/query/category/categoriesTree.generated';
//
// const { Option } = Select;
//
// interface CategoryFieldProps {
//   value?: number; // Assuming category ID is a number
//   onChange?: (value: number | undefined) => void; // onChange function that handles the selected value
// }
//
// interface Category {
//   label: React.ReactNode;
//   value: any;
//   id: number;
//   name: string;
// }
//
// export function CategoryField({ value, onChange }: CategoryFieldProps) {
//   const [categoryOptions, setCategoryOptions] = useState<Category[]>([]);
//   const { data: treeData } = useGetCategoriesTreeQuery();
//
//   useEffect(() => {
//     if (treeData?.categoriesTree) {
//       // Map categoriesTree data to Select options
//       const options = treeData.categoriesTree.map((category: { name: any; id: any; }) => ({
//         label: category.name,
//         value: category.id,
//       }));
//       setCategoryOptions(options);
//     }
//   }, [treeData?.categoriesTree]);
//
//   if (categoryOptions.length === 0) return <Skeleton />;
//
//   return (
//     <Select
//       value={value}
//       onChange={onChange}
//       placeholder="Select a category"
//       style={{ width: '100%' }}
//     >
//       {categoryOptions.map((option) => (
//         <Option key={option.value} value={option.value}>
//           {option.label}
//         </Option>
//       ))}
//     </Select>
//   );
// }
//
