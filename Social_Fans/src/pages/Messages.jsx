import React from 'react'

const Messages = () => {

  const user = { id: "user_1" };

  const [chat, setChat] = useState([])
  const [searchquery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchUserChats = async () => {
    setChat(dummyChats)
    setLoading(false)
  }

  useEffect(()=> {
    fetchUserChats()
    const interval = setInterval(()=>{
      fetchUserChats();
    }, 10*1000)
    return () => clearInterval(interval);
  },[])

  return (
    <div>

    </div>
  )
}

export default Messages