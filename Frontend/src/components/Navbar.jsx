import { Link } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {
  const [currentPage, setCurrentPage] = useState('photos')
  const setButton = (page)=>{
    setCurrentPage(page);
  }
  
  return (
    <div style={{boxShadow : "0 4px 24px"}} className="z-50 fixed top-7 h-15 w-7/10 rounded-4xl left-3/20 flex items-center justify-center bg-gray-400">
      <Link to='/' onClick={()=>{
        setButton('photos');
      }}  

      className={`w-1/2 h-full text-center flex items-center justify-center text-xl rounded-l-4xl font-bold transition-all duration-300 ease-in-out ${currentPage == 'photos' ? "bg-gray-900 text-gray-200":"bg-gray-400 text-black shadow-[inset_0_4px_24px_rgba(0,0,0,0.2)]"} active:scale-95`}>Photos</Link>
      <Link to='/upload' 
      onClick={()=>{
        setButton('upload');
      }}   
      className={`w-1/2 h-full text-center flex items-center justify-center text-xl rounded-r-4xl font-bold  transition-all duration-300 ease-in-out ${currentPage == 'upload' ? "bg-gray-900 text-gray-200":"bg-gray-400 text-black shadow-[inset_0_4px_24px_rgba(0,0,0,0.2)]"} active:scale-95`}>Upload</Link>
    </div>
  )
}

export default Navbar
