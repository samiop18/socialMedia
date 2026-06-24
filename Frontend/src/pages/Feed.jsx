
import { useState ,useEffect } from "react";
import axios from "axios";
const Feed = () => {
  const [posts,setPosts] = useState([]);
  useEffect(()=>{
    axios.get('http://localhost:3000/posts')
    .then((res)=>{
      setPosts(res.data.posts)
    })
  },[])
  return (
    <div className="h-screen w-full bg-gray-200 flex flex-col justify-end items-center">
      <div className=" w-full h-full overflow-y-scroll">
        <div className="h-30 w-full"></div>
        {posts.map((e) => {
          return (
            <div key={e._id} style={{boxShadow : "0 4px 12px"}} className="w-80 h-100 lg:h-120 lg:w-270 m-auto mt-10 rounded-3xl flex flex-col justify-center items-center">
              <img
                src={e.image}
                className="w-full h-8/10 bg-gray-300 rounded-t-3xl object-cover"
              ></img>
              <div className="h-2/10 text-lg text-center flex items-center justify-center">
                {e.caption}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Feed;
