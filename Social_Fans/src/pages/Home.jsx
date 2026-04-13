import React from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import LatestListings from '../components/LatestListings'
import Plans from '../components/Plans'

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestListings />
      <Plans />
      <Footer />
    </div>
  )
}

export default Home