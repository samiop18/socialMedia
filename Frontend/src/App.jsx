import {Route , Routes} from "react-router-dom"
import Feed from "./pages/Feed"
import Upload from "./pages/Upload"
import Navbar from "./components/Navbar"
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Feed />} />
        <Route path='/upload' element={<Upload />} />
      </Routes>
    </div>
  )
}

export default App
