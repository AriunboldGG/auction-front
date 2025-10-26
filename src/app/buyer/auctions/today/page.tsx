import { mockAuctions } from "@/data/auctions";
import Header from "@/app/buyer/components/layout/Header";
import Footer from "@/app/buyer/components/layout/Footer";

export default function TodayAuctions() {
  // Filter auctions that are happening today (you can modify this logic)
  const todaysAuctions = mockAuctions.filter((auction, index) => index < 6);

  return (
    <main>
      <div className="container mx-auto lg:px-40">
        <Header />
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */ }
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Өнөөдөр болох дуудлага худалдаа
          </h1>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 text-lg bg-gray-100 rounded-md">
              Нийт: { todaysAuctions.length } дуудлага
            </span>
            <span className="px-4 py-2 text-lg border border-gray-300 rounded-md">
              Идэвхтэй: { todaysAuctions.filter(a => a.isLive).length }
            </span>
          </div>
        </div>
      </section>

      {/* Auctions Grid */ }
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Filters and Sort */ }
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center space-x-4">
              <h2
                className="text-2xl font-bold text-gray-900"
              >
                Дуудлага худалдаанууд
              </h2>
              <div className="h-8 w-px bg-gray-300"></div>
              <span className="text-gray-600">{ todaysAuctions.length } үр дүн</span>
            </div>

            <div className="flex items-center space-x-3">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF4405] focus:border-transparent">
                <option>Бүгд</option>
                <option>Идэвхтэй</option>
                <option>Дууссан</option>
              </select>
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF4405] focus:border-transparent">
                <option>Хамгийн сүүлд</option>
                <option>Үнэ өсөх</option>
                <option>Үнэ буурах</option>
              </select>
            </div>
          </div>

          {/* Auctions Grid */ }
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            { todaysAuctions.map((auction) => (
              <div key={ auction.id } className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg shadow-md">
                <div
                  className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Зураг</span>
                </div>
                <div className="p-6 pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${auction.isLive ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                      { auction.isLive ? 'Идэвхтэй':'Дууссан' }
                    </span>
                    <span className="text-xs text-gray-500">
                      ID: { auction.id }
                    </span>
                  </div>
                  <h3 className="text-lg line-clamp-2">{auction.title}</h3>
                  <p className="line-clamp-2 text-gray-600">{auction.description}</p>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Одоогийн үнэ:</span>
                      <span className="font-bold text-lg text-[#FF4405]">
                        ₮{ (auction.currentBid || 0).toLocaleString() }
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Эхлэх үнэ:</span>
                      <span className="font-semibold text-gray-900">
                        ₮{ (auction.startingBid || 0).toLocaleString() }
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Дуусах хугацаа:</span>
                      <span className="font-semibold text-gray-900">{ auction.endTime || 'Тодорхойгүй' }</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Санал:</span>
                      <span className="font-semibold text-gray-900">{ auction.bidders || 0 }</span>
                    </div>
                  </div>

                  <hr className="my-4 border-gray-200"/>

                  <div className="flex space-x-2">
                    <button
                      className="flex-1 bg-[#FF4405] hover:bg-[#E63D04] text-white px-4 py-2 rounded-md"
                    >
                      Санал өгөх
                    </button>
                    <button
                      className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer"
                    >
                      Дэлгэрэнгүй
                    </button>
                  </div>
                </div>
              </div>
            )) }
          </div>

          {/* Load More Button */ }
          <div className="text-center mt-12">
            <button
              className="px-8 py-3 border-2 border-[#FF4405] text-[#FF4405] hover:bg-[#FF4405] hover:text-white transition-all duration-200 rounded-md"
            >
              Дэлгэрэнгүй үзэх
            </button>
          </div>
        </div>
      </section>
    </div>
    
    {/* Full-width Footer */}
    <Footer />
  </main>
  );
} 