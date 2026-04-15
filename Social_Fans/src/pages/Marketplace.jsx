import { ArrowLeftIcon, FilterIcon } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import FilterSidebar from '../components/FilterSidebar'


const Marketplace = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [showFilterPhone, setShowFilterPhone] = useState(false)
  const {listings} = useSelector((state) => state.listing)
  const [filters, setFilters] = useState({
    platform: [],
    maxPrice: 100000,
    minFollowers: 0,
    maxFollowers: Infinity,
    niche: null,
    verified: false,
    monetized: false,
    search: searchParams.get('search') || '',
  })
  const filteredListings = listings.filter(listing => {
    if (filters.platform.length > 0 && !filters.platform.includes(listing.platform)) return false
    if (listing.price > filters.maxPrice) return false
    if (listing.followers_count < filters.minFollowers || listing.followers_count > filters.maxFollowers) return false
    if (filters.niche && listing.niche !== filters.niche) return false
    if (filters.verified && !listing.verified) return false
    if (filters.monetized && !listing.monetized) return false
    if (filters.search && !listing.username.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
      <header>
        <navbar />
      </header>
      <div className='flex items-center justify-between text-slate-500'>
        <button onClick={()=>{navigate('/'); window.scrollTo(0, 0)}} className='flex items-center gap-2 py-5 text-sm font-medium'>
          <ArrowLeftIcon className='size-4'/>
          Back to Home
        </button>
        <button onClick={() => setShowFilterPhone(true)} className='flex items-center gap-2 py-5 text-sm font-medium'>
          <FilterIcon className='size-4'/>
          Filters
        </button>
      </div>
      <div className='relative flex items-start justify-between gap-8 pb-8'>
         
         <FilterSidebar setFilters={setFilters} filters={filters} setShowFilterPhone={setShowFilterPhone} showFilterPhone={showFilterPhone} />

          <div className='flex-1 grid xl:grid-cols-2 gap-4'>
            {filteredListings.sort((a, b) => a.featured ? -1 : b.featured ? 1 : 0).map((listing, index) => (
              <ListingCard listing={listing} key={index}/>
            ))}
          </div>
      </div>
    </div>
  )
}

export default Marketplace