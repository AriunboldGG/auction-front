"use client"

import Header from "@/app/buyer/components/layout/Header"
import Footer from "@/app/buyer/components/layout/Footer"
import Image from "next/image"

export default function AboutPage() {
  return (
    <main>
      <div className="container mx-auto lg:px-40">
        <Header />
      </div>
      
      <article className="py-8 lg:py-12">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="text-center text-gray-700 space-y-6 text-lg leading-relaxed">
              <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
                Танилцуулга
              </h1>
              <p className="text-justify">
                Монголын хамгийн анхны дуудлага худалдааны torgoniizam.mn-д тавтай морилно уу. Манай цахим хуудас нь зээлийн барьцаанд хураагдсан эд зүйлсийг онлайн дуудлага худалдааны хэлбэрээр борлуулдаг юм. torgoniizam.mn сайтын тусламжтайгаар та хүссэн бараа бүтээгдэхүүнээ хоёрдогч зах зээлд ченжийн гар дамжилгүйгээр худалдаж авахаас гадна, зах зээлийн бодит үнээр эсвэл түүнээс ч бага үнээр ялагч болж авах боломжтой. Баярлалаа, таныг хүндэтгэсэн Монголын анхны онлайн нээлттэй дуудлага худалдааны сайт torgoniizam.mn
              </p>
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Найдвартай</h3>
              <p className="text-gray-600 text-center">
                Бүх гүйлгээ баталгаатай, аюулгүй байдлыг хангасан
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Хялбар</h3>
              <p className="text-gray-600 text-center">
                Хэрэглэхэд хялбар, ойлгомжтой интерфэйс
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ил тод</h3>
              <p className="text-gray-600 text-center">
                Бүх үйл явц ил тод, шударга зарчмаар явагдана
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Эрхэм зорилго</h3>
              <p className="text-gray-700 leading-relaxed text-justify text-lg">
                Дуудлага худалдааны үйл явцыг цахим хэлбэрт шилжүүлэн, 
                хүн бүрт хүртээмжтэй, найдвартай үйлчилгээ үзүүлэх замаар 
                Монгол улсын худалдааны салбарыг хөгжүүлэхэд хувь нэмэр оруулах.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Алсын хараа</h3>
              <p className="text-gray-700 leading-relaxed text-justify text-lg">
                Монгол улсын дуудлага худалдааны салбарын тэргүүлэгч онлайн 
                платформ болж, хүн бүрт найдвартай, ил тод, хялбар үйлчилгээ 
                үзүүлэх замаар хэрэглэгчдийн итгэлийг хүлээн авах.
              </p>
            </div>
          </div>

        </section>
      </article>
      
      {/* Full-width Footer */}
      <Footer />
    </main>
  )
}

