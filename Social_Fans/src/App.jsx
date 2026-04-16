import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast' 

const Home = lazy(() => import('./pages/Home'))
const Marketplace = lazy(() => import('./pages/Marketplace'))
const Mylisting = lazy(() => import('./pages/Mylisting'))
const Managelisting = lazy(() => import('./pages/Managelisting'))
const Messages = lazy(() => import('./pages/Messages'))
const Myorder = lazy(() => import('./pages/Myorder'))
const ListingDetail = lazy(() => import('./pages/ListingDetail'))
const Loading = lazy(() => import('./pages/Loading'))
const ChatBox = lazy(() => import('./components/ChatBox'))

const App = () => {
  return (
    <div>
      <Toaster />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-600">Loading...</div>}>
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
        <ChatBox />
      </Suspense>
    </div>
  )
}

export default App
