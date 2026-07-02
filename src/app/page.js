import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/sections/HeroBanner'
import TrendingPlants from '@/components/sections/TrendingPlants'
import TopSelling from '@/components/sections/TopSelling'
import CustomerReviews from '@/components/sections/CustomerReviews'
import O2Plants from '@/components/sections/O2Plants'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-bg min-h-screen">
      <Navbar />
      <HeroBanner />
      <TrendingPlants />
      <TopSelling />
      <CustomerReviews />
      <O2Plants />
      <Footer />
    </main>
  )
}
