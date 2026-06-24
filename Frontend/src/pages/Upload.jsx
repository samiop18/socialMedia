
import axios from "axios"
const Upload = () => {
  const handleSubmit = async (e)=>{
    
    e.preventDefault()
    const formData = new FormData(e.target)
    axios.post("http://localhost:3000/create-posts",formData)
    .then((res)=>{
      console.log(res)
      alert("post uploaded successfully")
      e.target.reset()
    })
    .catch((err)=>{
      console.log(err)
      alert("error uploading the post")
    })
  }
  return (
    <div className="h-screen w-full bg-gray-300 items-center flex flex-col justify-center">
      <h1 className="text-2xl mt-15 font-extrabold text-gray-500 text-center uppercase">Upload yo<span className="text-gray-900">ur photos</span></h1>
      <div style={{boxShadow : "0 4px 24px"}} className="rounded-3xl mt-10 h-100 w-70 flex">
        <form onSubmit={(e)=>{
          handleSubmit(e);
        }} className=" h-full w-full flex flex-col items-center justify-center gap-10 bg-gray-400 rounded-3xl">
          
          <input type="text" name="caption" placeholder="Caption" className="rounded-3xl bg-gray-200 border-3 border-gray-700 h-1/10 w-9/10 flex items-center justify-center text-center "/>
          <input type="file" name="image" accept="image/*"  className="w-8/10 rounded-4xl h-1/7 items-center flex justify-center bg-gray-200 file:h-full file:w-1/2 file:bg-gray-900 file:text-gray-200 text-xs  file:font-semibold file:text-md transition-all duration-200 ease-in-out active:scale-110"/>
          <button style={{boxShadow : "0 4px 12px gray"}} type="submit" className="w-1/2 h-1/7 rounded-4xl bg-gray-900 font-bold text-white transition-all duration-300 ease-in-out active:scale-90">UPLOAD</button>
        </form>
      </div>
      
    </div>
  )
}

export default Upload
