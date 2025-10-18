import React,{useEffect,useState} from 'react'
import { useParams,useNavigate,Link } from 'react-router-dom'
import blogServices from '../appwrite/blogServices'
import imageServices from '../appwrite/imageServices'
import { useSelector } from 'react-redux'
import parse from 'html-react-parser'


function Post() {

  const {slug}=useParams()
  const [post, setPost] = useState(null)
  const navigate=useNavigate()
  const userData=useSelector((state)=>state.auth.userData)
  let isAuthor= (post && userData)? post.userId===userData.userId : false



  useEffect(() => {
    if(slug){
      blogServices.getPost(slug)
      .then((response)=>setPost(response))
      .catch((error)=>{
        console.log("Post page:: ",error);
        navigate("/")
      })
    }
  }, [slug])

  async function deletePost(){
    try {
      const response= await blogServices.deletePost(post.$id)
      if(response){
        await imageServices.deleteImage(post.featuredimage)
        navigate("/")
      }
    } catch (error) {
      console.log("Delete Post Error:", error);
      
    }
  }
  
  if (!post) {
    return (
      <div className="text-center mt-10 text-gray-600 text-lg font-medium">
        Loading...
      </div>
    )
  }
  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 pt-8 pb-8">
  <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 shadow-sm shadow-white rounded-xl">
    <div className="mb-6">
      <img
        src={imageServices.imagePreview(post.featuredimage)}
        alt={post.title}
        className="w-full h-auto rounded-lg shadow"
      />
    </div>

    {isAuthor && (
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => navigate(`/edit-post/${slug}`)}
          className="px-4 py-2 bg-yellow-500 text-white font-semibold rounded hover:bg-yellow-600 transition"
        >
          Edit
        </button>
        <button
          onClick={deletePost}
          className="px-4 py-2 bg-red-600 text-white font-semibold rounded hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    )}

    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">{post.title}</h1>
    <div className="prose max-w-none prose-blue dark:prose-invert dark:text-white">{parse(post.content)}</div>
  </div>
</div>


  )
}

export default Post