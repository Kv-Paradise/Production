import React from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Feature from '../components/Feature'

const Home = () => {
  return (
    <div>
      <div>
        <Hero />
      </div>
      <div>
        <Feature />
        <Feature />
      </div>
      <footer><Footer /></footer>
    </div>

  )
}

export default Home