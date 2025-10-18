import React,{useEffect,useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import blogServices from '../appwrite/blogServices'
import { PostForm } from '../components'

function EditPost() {

  const [post, setPost] = useState(null)
  const {slug}=useParams()
  const navigate=useNavigate()

  useEffect(()=>{
    if(slug){
      blogServices.getPost(slug)
      .then((response)=>setPost(response))
      .catch((error)=>{
        console.log("EditPost::Error:: ",error);
        
      })
    }else{
      navigate("/")
    }
  },[slug])

  

  return post? (
    <div className=''>
      <PostForm post={post}/>
    </div>
  ):
  (
    <div>
      <h1 className='text-2xl font-semibold text-gray-700 mb-4'>Post not found !</h1>
      <button 
      className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition' 
      onClick={()=>navigate("/")}>Go to Home</button>
    </div>
  )
}

export default EditPost