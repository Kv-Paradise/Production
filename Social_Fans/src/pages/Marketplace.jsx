import { ArrowLeftIcon, FilterIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'


const Marketplace = () => {
  const navigate = useNavigate()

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
      </div>
      <div></div>
    </div>
  )
}

export default Marketplace