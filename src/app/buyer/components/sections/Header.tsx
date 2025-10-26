'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Dropdown, MenuProps, Space } from 'antd'
import { IoChevronDown } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { IoMdLogIn } from "react-icons/io";


export default function Header() {
  const items: MenuProps['items'] = [
    {
      key: 'today',
      label: (
        <Link className="p-2" href="/buyer/auctions/today">
          Өнөөдрийн дуудлага худалдаа
        </Link>
      ),
    },
    {
      key: 'upcoming',
      label: (
        <Link className="p-2" href="/buyer/auctions/pending">
          Хүлээгдэж буй дуудлага худалдаа
        </Link>
      ),
    },
  ];

  return (
    <header className="flex items-center justify-between p-4">
      <section className="flex items-center gap-4">
        <div className="flex items-center flex-col gap-0">
          <Image
            src="/logo.png"
            alt="Торгоны зам"
            width={ 110 }
            height={ 50 }
          />
          <p className="font-mono font-bold">Торгоны зам</p>
        </div>

        <nav>
          <ul className="ml-4 gap-2 flex space-x-4 items-center justify-between font-bold font-mono">
            <li className="bg-primary text-white rounded-full p-2"><Link href="/public">Эхлэл</Link></li>
            <li>
              <Dropdown menu={ { items } } trigger={ ['click'] }>
                <a className="hover:cursor-pointer" onClick={ (e) => e.preventDefault() }>
                  <Space>
                    Дуудлага худалдаа
                    <IoChevronDown/>
                  </Space>
                </a>
              </Dropdown>
              <Link href="/buyer/auctions" className="hover:underline"></Link>
            </li>

            <li><Link href="/buyer/about" className="hover:underline">Танилцуулга</Link></li>
          </ul>
        </nav>
      </section>

      <nav className="flex font-bold font-mono items-center justify-between space-x-6">
        <Link href="/buyer/auth/register" className="hover:underline flex items-center gap-2 text-primary">
          <FaPlus size={ 16 }/>
          Бүртгүүлэх</Link>

        <Link href="/buyer/auth/login"
              className="text-white bg-dark py-2 px-4 rounded-full flex items-center gap-2 hover:underline">
          <IoMdLogIn size={ 20 }/>
          Нэвтрэх
        </Link>
      </nav>
    </header>
  )
}