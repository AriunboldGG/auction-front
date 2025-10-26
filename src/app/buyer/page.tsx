import Footer from "@/app/buyer/components/layout/Footer";
import HeroSearch from '@/app/buyer/components/home/HeroSearch'
import LiveAuctionSlider from '@/app/buyer/components/home/LiveAuctionSlider'
import AuctionSteps from '@/app/buyer/components/home/AuctionSteps'
import PendingAuctions from '@/app/buyer/components/home/PendingAuctions'
import CompletedAuctions from '@/app/buyer/components/home/CompletedAuctions'
import Header from "@/app/buyer/components/layout/Header";

export default function Home() {
  return (
    <main>
      <div className="container mx-auto lg:px-40">
        <Header/>
      </div>

      <article>
        <div className="container mx-auto lg:px-40">
          <HeroSearch/>
        </div>

        <div className="container mx-auto lg:px-40">
          <LiveAuctionSlider/>
        </div>

        {/* Full-width AuctionSteps */}
        <AuctionSteps/>

        <div className="container mx-auto lg:px-40">
          <PendingAuctions/>
        </div>

        <div className="container mx-auto lg:px-40">
          <CompletedAuctions/>
        </div>
      </article>
      
      {/* Full-width Footer */}
      <Footer/>
    </main>
  );
}
