import React from 'react'

const Title = ({ title, description }) => {
  return (
    <div className='mb-8 text-center'>
      <h2 className='text-3xl font-semibold text-slate-900'>{title}</h2>
      <p className='mt-2 text-sm text-slate-600 max-w-2xl mx-auto'>{description}</p>
    </div>
  )
}

export default Title
