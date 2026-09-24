

import NewQuick from './components/NewQuick'
import PendingVerification from './components/PendingVerification'
import RES from './components/RES'
import RevenueDistribution from './components/RevenueDistribution'
import TotalCards from './components/TotalCards'
import WelcomeBanner from './components/WelcomeBanner'

const Dashboard = () => {
  return (
    <div className='bg-[#F4F7FF]'>
      <WelcomeBanner />
      <TotalCards />
      <PendingVerification />
      <RES />
      <NewQuick />
    </div>
  )
}

export default Dashboard