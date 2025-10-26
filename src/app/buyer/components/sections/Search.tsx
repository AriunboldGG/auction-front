'use client';

import { Input, Space, Select } from 'antd'
import { IoSearch } from 'react-icons/io5'
import { Button } from '@headlessui/react'

const { Option } = Select;


export default function Search() {

  return (
    <section
      className="mt-10 flex flex-col items-center font-mono text-white justify-center bg-[url('/background.jpg')] h-64 w-full bg-cover bg-center rounded-lg">
      <h1 className="font-bold text-2xl text-center">Хүссэн бүхнээ <br/> дуудлага худалдаанаас</h1>

      <div
        className="mt-4 flex bg-gradient-to-r from-primary/70 via-red-800/60 to-red-900 rounded-full px-4 py-3 items-center">
        <Space.Compact size="large" className="w-[600px] bg-white overflow-hidden"
                     style={ {
                       borderRadius: "9999px",
                       border: "none",
                     } }
        >
          <Input size="large"
                 allowClear
                 className="w-2/3"
                 style={ {
                   border: "none",
                   borderRadius: 0,
                 } }
                 placeholder="Барааны нэрээр хайх..."/>
          {/* <Select size="large" defaultValue="all" className="w-1/3 bg-white">
            <Option value="all">Бүх ангилал</Option>
            <Option value="category2">Category 2</Option>
            <Option value="category3">Category 3</Option>
          </Select> */}
        </Space.Compact>

        <button className="ml-6 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
          <IoSearch className="w-5 h-5"/>
        </button>
      </div>
    </section>
  );
}