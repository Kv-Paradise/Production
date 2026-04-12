import { ArrowLeftIcon, FilterIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import navbar from '../components/navbar'


const Marketplace = () => {
  const navigate = useNavigate()
  const {showfilterPhone, setShowFilterPhone} = React.useState(false)

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32'>
      <header>
        <navbar />
      </header>
      <div className='flex items-center justify-between text-slate-500'>
        <button onClick={()=>{navigate('/'); scrollTo(0, 0)}} className='flex items-center gap-2 py-5 text-sm font-medium'>
          <ArrowLeftIcon className='size-4'/>
          Back to Home
        </button>
        <button onAbort={()=>setShowFilterPhone(true)} className='flex sm:hidden items-center gap-2 py-5 text-sm font-medium'  >
          <FilterIcon className='size-4'/>
          filters
          </button>
      </div>
      <div></div>
    </div>
  )
}

export default Marketplace