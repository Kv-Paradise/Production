import React, { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { Loader2Icon, CopyIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { dummyOrders, platformIcons } from '../assets/assets';
import { formatDateUTC } from '../utils/formatDate';

const Myorder = () => {
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const fecthOrders = useCallback(async () => {
    setOrders(dummyOrders);
    setLoading(false);
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fecthOrders();
  }, [fecthOrders])

  const mask = (val, type) => {
    if (type === "password") {
      return "********";
    }
    return String(val);
  }

  const copy = async (txt) => {
    try {
      await navigator.clipboard.writeText(txt);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Failed to copy");
    }
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  }

  if (loading) {
    return (
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
        <Loader2Icon className='animate-spin text-indigo-600 mx-auto mt-14' size={24} />
      </div>
    )
  }

  if (!orders.length) {
    return (
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
        <div className='max-w-2xl mx-auto mt-14 bg-white rounded-xl border border-gray-200 p-8 text-center'>
          <h3 className='text-lg font-semibold text-gray-800'>No Orders Found</h3>
          <p className='text-sm text-gray-600 mt-2'>You have not placed any orders yet.</p>
        </div>
      </div>
    )
  }
  return (
    <div className='px-4 md:px-16 lg:px-24 xl:px-32 py-6'>
      <h2 className='text-2xl font-semibold mb-6'>My Orders</h2>

      <div className='space-y-4'>
        {orders.map((order) => {
            const id = order.id;
            const listing = order.listing;
            const credential = order.credential;
            const isExpanded = expandedId === id;

        return (
        <div key={id} className='bg-white rounded-lg border border-gray-200 p-5'>
          <div className='flex items-start flex-1'>
            <div className='p-2 rounded-lg bg-gray-50 max-sm:hidden'>
              {platformIcons[listing?.platform] }
            </div>

            <div className='flex-1'>
              <div className='flex item-start justify-between gap-4'>
                <div>
                  <h3 className='text-lg font-semibold'>
                    {listing?.title}
                  </h3>
                  <p className='text-sm text-gray-600 mt-1'>
                    @{listing?.username} • <span className='capitalize'>{listing?.platform}</span>
                  </p>
                  <div className='flex gap-2 mt-2'>
                    {listing?.verified && (
                      <span className='flex item-center text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md'>
                        Verified
                      </span>)}
                    {listing?.monetized && (
                      <span className='flex item-center text-xs bg-green-50 text-green-600 px-2 py-1 rounded-md'>
                        <span className='text-xs font-medium'>$</span>
                        Monetized
                      </span>
                    )}
                  </div>
                </div>
                <div className='text-right'>
                  <p className='text-lg font-semibold text-gray-900'>{currency}{order.amount}</p>
                  <p className='text-sm text-gray-500'>{formatDateUTC(order.createdAt)}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${order.isPaid ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.isPaid ? 'Paid' : 'Pending'}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => toggleExpand(id)}
                className='mt-3 flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800'
              >
                {isExpanded ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
                {isExpanded ? 'Hide Credentials' : 'View Credentials'}
              </button>

              {isExpanded && credential && (
                <div className='mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200'>
                  <h4 className='font-medium text-gray-800 mb-3'>Account Credentials</h4>
                  <div className='space-y-3'>
                    {credential.originalCredential?.map((cred, idx) => (
                      <div key={idx} className='flex items-center justify-between'>
                        <div>
                          <p className='text-sm font-medium text-gray-700'>{cred.name}</p>
                          <p className='text-sm text-gray-500'>{mask(cred.value, cred.type)}</p>
                        </div>
                        <button 
                          onClick={() => copy(cred.value)}
                          className='p-2 hover:bg-gray-200 rounded'
                        >
                          <CopyIcon size={16} className='text-gray-600' />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        )})}
      </div>
    </div>
  )
}

export default Myorder