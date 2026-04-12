import React from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import ListingCard from '../components/Listingcard'


const Home = () => {
  return (
    <div>
      <div>
        <Hero />
      </div>
      <div>
        <ListingCard />
      </div>
      <footer><Footer /></footer>
    </div>

  )
}

export default Home