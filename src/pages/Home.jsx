import { useState,useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PostCard } from '../components';
import blogServices from '../appwrite/blogServices';

export default function Home() {

  const authStatus=useSelector((state)=>state.auth.status)
  const [allPosts, setAllPosts] = useState(null)
  const navigate=useNavigate()

  useEffect(() => {
    
        blogServices.getAllPosts([])
        .then((response)=>response? setAllPosts(response.documents):null)
        .catch((error)=>console.log("All Posts::Error:: ",error))
     
  }, [authStatus])
  
  if(allPosts===null){
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 p-6">
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
      Welcome to <span className="text-black dark:text-white">Super</span><span className="text-blue-500 dark:text-blue-400">Devs</span>
    </h1>
    <p className="text-lg text-gray-500 dark:text-gray-300 mb-2 text-center max-w-3xl font-medium">
      Unlock the world of coding, AI, and machine learning with expert articles and deep insights.
    </p>
    <div className="text-lg text-gray-500 dark:text-gray-300 mb-8 text-center max-w-3xl font-medium">
      Stay ahead of the curve and explore the innovations shaping tomorrow!
    </div>
    <Link to="/sign-in">
      <button className="px-6 py-3 bg-blue-600 text-white rounded-full text-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors duration-300 shadow-md">
        Sign In
      </button>
    </Link>
  </div>
  
  )
}else if(allPosts.length>0){
  return(
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 m-0">
  <div className="flex gap-8 flex-wrap p-5">
    {allPosts.map((post) => (
      <div key={post.$id}>
        <PostCard {...post} />
      </div>
    ))}
  </div>
</div>

  )
}else{
  return (
    <div className="text-center mt-10 text-gray-600 dark:text-gray-300 text-xl font-medium">
  <p>No posts found. Start by creating your first post!</p>
  <button
    onClick={() => navigate('/add-post')}
    className="mt-4 mb-10 px-6 py-3 bg-blue-600 text-white rounded-full text-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors duration-300 shadow-md"
  >
    Create Post
  </button>
</div>

  )
}
}

