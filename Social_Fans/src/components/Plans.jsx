import { PricingTable } from '@clerk/react'
import React from 'react'

const Plans = () => {
  return (
    <div className='max-w-2xl mx-auto z-20 my-30 max-md:px-4'>
      <div className='text-center'>
        <h2 className='text-4xl font-semibold text-gray-700'>Choose Your Plan</h2>
        <p className='text-gray-500 text-sm max-w-md mx-auto'>Start your free trial today and explore our premium features.</p>
      </div>
      <div className='mt-14'>
        <PricingTable />
      </div>
    </div>
  )
}

export default Plans
