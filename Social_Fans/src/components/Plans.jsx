import React from 'react'

const Plans = () => {
  return (
    <div className='max-w-2xl mx-auto z-20 my-30 max-md:px-4'>
      <div className='text-center'>
        <h2 className='text-4xl font-semibold text-gray-700'>Choose Your Plan</h2>
        <p className='text-gray-500 text-sm max-w-md mx-auto'>Start your free trial today and explore our premium features.</p>
      </div>
      <div className='mt-8 grid gap-4 md:grid-cols-2'>
        <div className='rounded-2xl border border-gray-200 p-6 bg-white shadow-sm'>
          <h3 className='text-xl font-semibold text-gray-800'>Starter</h3>
          <p className='mt-2 text-sm text-gray-500'>Explore listings and manage your first account.</p>
          <p className='mt-4 text-3xl font-bold text-gray-900'>$0</p>
        </div>
        <div className='rounded-2xl border border-indigo-200 p-6 bg-indigo-50 shadow-sm'>
          <h3 className='text-xl font-semibold text-gray-800'>Pro</h3>
          <p className='mt-2 text-sm text-gray-600'>Advanced tools for active sellers and buyers.</p>
          <p className='mt-4 text-3xl font-bold text-indigo-700'>$29</p>
        </div>
      </div>
    </div>
  )
}

export default Plans
