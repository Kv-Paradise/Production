import React, { useState, useEffect, useCallback } from 'react'
import { dummyChats } from '../assets/assets'

const Messages = () => {

  const [chat, setChat] = useState([])
  const [searchquery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchUserChats = useCallback(async () => {
    setChat(dummyChats)
    setLoading(false)
  }, [])

  useEffect(()=> {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUserChats()
    const interval = setInterval(()=>{
      fetchUserChats();
    }, 10*1000)
    return () => clearInterval(interval);
  }, [fetchUserChats])

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
      <h1 className='text-3xl font-bold text-gray-800 mb-6'>Messages</h1>
      {loading ? (
        <div className='flex justify-center'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600'></div>
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="Search chats..."
            value={searchquery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='w-full p-2 border border-gray-300 rounded mb-4'
          />
          <div className='space-y-4'>
            {chat.filter(c => c.listing.title.toLowerCase().includes(searchquery.toLowerCase())).map((c, index) => (
              <div key={index} className='border border-gray-200 rounded p-4'>
                <h3 className='font-semibold'>{c.listing.title}</h3>
                <p>Last message: {c.messages[c.messages.length - 1]?.text || 'No messages'}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Messages