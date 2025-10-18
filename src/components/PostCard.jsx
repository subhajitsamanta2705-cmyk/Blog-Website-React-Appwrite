import React,{useState,useEffect} from 'react'
import imageServices from '../appwrite/imageServices'
import { Link } from 'react-router-dom'

function PostCard({$id,title,featuredimage}) {
 
  return (
    <Link to={`/post/${$id}`}>
  <div className="bg-white w-65 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
    <div className="h-48 w-full overflow-hidden">
      <img
        src={imageServices.imagePreview(featuredimage)}
        alt="Image"
        className="object-cover w-full h-full"
      />
    </div>
    <div className="p-4">
      <h2 className="text-xl text-center font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300 font-serif" >
        {title}
      </h2>
    </div>
  </div>
</Link>
  )
}

export default PostCard