import Home from './pages/Home'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Marketplace from './pages/Marketplace'
import Mylisting from './pages/Mylisting'
import Managelisting from './pages/Managelisting'
import Messages from './pages/Messages'
import Myorder from './pages/Myorder'
import ListingDetail from './pages/ListingDetail'
import Loading from './pages/Loading'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import { useLocation } from 'react-router-dom'

const App = () => {
  const location = useLocation();
  return (
    <div>
      (!location.pathname.includes('/loading')) && <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/marketplace' element={<Marketplace />} />
        <Route path='/my-listings' element={<Mylisting />} />
        <Route path='/listing/:listingId' element={<ListingDetail />} />
        <Route path='/create-listing' element={<Managelisting />} />
        <Route path='/edit-listing/:Id' element={<Managelisting />} />
        <Route path='/messages' element={<Messages />} />
        <Route path='/my-orders' element={<Myorder />} />
        <Route path='/loading' element={<Loading />} />
      </Routes>
    </div>
  )
}

export default App