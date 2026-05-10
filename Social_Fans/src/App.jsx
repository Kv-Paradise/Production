import Home from './pages/Home'
import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Marketplace from './pages/Marketplace'
import Mylisting from './pages/Mylisting'
import Managelisting from './pages/Managelisting'
import Messages from './pages/Messages'
import Myorder from './pages/Myorder'
import ListingDetail from './pages/ListingDetail'
import Loading from './pages/Loading'
import ChatBox from './components/ChatBox'
import Navbar from './components/Navbar'
import Layout from './components/admin/Layout'
import Dashboard from './components/admin/Dashboard'
import AllListings from './components/admin/AllListings'
import CredentialChange from './components/admin/CredentialChange'
import CredentialVerify from './components/admin/CredentialVerify'
import Transactions from './components/admin/Transactions'
import Withdrawal from './components/admin/Withdrawal'

const App = () => {
  const { pathname } = useLocation();
  return (
    <div>
      {!pathname.includes("/admin") && <Navbar />}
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
        <Route path='/admin' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='verify-credentials' element={<CredentialVerify />} />
          <Route path='change-credentials' element={<CredentialChange />} />
          <Route path='list-listings' element={<AllListings />} />
          <Route path='transactions' element={<Transactions />} />
          <Route path='withdrawal' element={<Withdrawal />} />
        </Route>
      </Routes>
      <ChatBox />
    </div>
  )
}

export default App
