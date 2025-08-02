import { useEffect, useState, useSyncExternalStore } from 'react'
import assets from './assets/assets.js'


function App() {

  const [AllImgaes, setAllImgaes] = useState([])
  const [Search, setSearch] = useState('')
  const [page, setpage] = useState(1)
  const [flag, setflag] = useState(false)
  const [loading, setloading] = useState(false)


  const GetImage = async () => {
    setloading(true)
    const apiResponse = await fetch(`https://api.unsplash.com/search/photos?page=${page}&query=${Search}&client_id=wEmjupbIHSg-yTEXWVjJbO8-mBkG9j7KNUYqZLL4els&per_page=20`)

    const data = await apiResponse.json();
    setAllImgaes(data.results)
    setloading(false)
  }

  useEffect(() => {
    if (Search) {
      GetImage()
      // setAllImgaes(prev => [...prev, ...data.results]);
    }

  }, [page])


  return (
    <>
      <div className={`w-full ${flag ? 'h-fit' : 'h-screen'} py-10 bg-violet-900 flex flex-col items-center pt-20 gap-10`}>
        <h1 className='text-white text-7xl font-bold'>Image Engine</h1>

        {/* Search Bar */}
        <div className='w-[80%] flex items-center justify-center'>
          <input onChange={(e) => { setSearch(e.target.value) }} value={Search} type="text" placeholder='Search any image' className='w-[40%] h-[60px] bg-white px-6 text-xl text-gray-800 rounded-l-xl border-none outline-none' />

          <button className='bg-sky-400 w-[100px]  h-[60px] flex justify-center items-center rounded-r-xl'><img src={assets.search} onClick={() => { GetImage(), setflag(true) }} className='w-10 h-10 cursor-pointer' alt="Search-btn" /></button>
        </div>

        {loading && <img src={assets.loading} className={`w-60 mt-40 ${loading && 'rotate-180'} transition-all`} alt="loading" />}

        {/* Image showcase */}
       {flag ? <div className='w-[80%] h-fit mt-10 flex flex-wrap justify-center gap-5'>
          {AllImgaes?.map((image, index) => {
            return <a key={index} href={image.links.html} target='_blank'><img src={image.urls.small} className='w-auto h-[400px]' alt="images" /></a>
          })}
        </div>
        : 
        <div className='flex justify-center items-center mt-20'><img src={assets.logo} className='w-[400px] h-[400px]' alt="LOGO" /></div>
        }

        {flag && <button onClick={() => { setpage(prev => prev + 1) }} className='bg-pink-600 rounded-2xl text-white text-2xl w-fit px-4 py-3 font-bold cursor-pointer'>Show More</button>}

      </div>
    </>
  )
}

export default App
