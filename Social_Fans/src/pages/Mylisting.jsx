import { Eye, Plus } from 'lucide-react';
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import StartCard from '../components/StartCard';

const Mylisting = () => {
  const { userListings, balance } = useSelector((state) => state.listing);
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const navigate = useNavigate();

  const totalValue = (userListings || []).reduce((sum, listing) => sum + (listing.price || 0), 0);
  const activeListings = (userListings || []).filter((listing) => listing.status === "active").length;
  const soldListings = (userListings || []).filter((listing) => listing.status === "sold").length;
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
      {/* Header */}
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-8'>
        <div>
          <h1 className='text-3xl font-bold text-gray-800'>My Listings</h1>
          <p className='text-gray-600 mt-1'>Manage your listings and view their performance.</p>
        </div>
        <button onClick={() => navigate('/create-listing')} className='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded font-medium flex items-center space-x-2 mt-4 md:mt-0 '>
          <Plus className='size-4 ' />
          <span>New Listing</span>
        </button>
      </div>
      {/* Stats */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          <StartCard title="Total Value" value={`${currency}${totalValue}`} icon={<Eye className='text-indigo-600' />} color="indigo" />
          <StartCard title="Active Listings" value={activeListings} icon={<Eye className='text-green-600' />} color="green" />
          <StartCard title="Sold Listings" value={soldListings} icon={<Eye className='text-yellow-600' />} color="yellow" />
          <StartCard title="Balance" value={`${currency}${balance?.available || 0}`} icon={<Eye className='text-indigo-600' />} color="indigo" />
      </div>
    </div>
  )
}

export default Mylisting