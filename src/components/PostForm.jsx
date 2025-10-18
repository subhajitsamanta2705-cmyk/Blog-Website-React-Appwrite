import React, { useCallback,useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {  useSelector } from 'react-redux'
import blogServices from '../appwrite/blogServices'
import imageServices from '../appwrite/imageServices'
import RTE from './RTE'
import Select from './Select'
import Input from './Input'

function PostForm({post}) {

    const navigate=useNavigate()
    const userData=useSelector((state)=>state.auth.userData)
    const {register,handleSubmit,watch,control,setValue,getValues}=useForm({
        defaultValues:{
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active"
        }
    })

    async function postSubmit(data) {
        try {
                if(post){
                        const file= data.image[0]? await imageServices.uploadImage(data.image[0]):null
                        if(file){
                            await imageServices.deleteImage(post.featuredimage)
                        }
                        const dbPost= await blogServices.updatePost(post.$id,{
                            ...data,
                            featuredimage:file?.$id
                        })
                        if(dbPost){
                            navigate(`/post/${dbPost.$id}`)
                        }
                }else{
                    const file=data.image[0]? await imageServices.uploadImage(data.image[0]) : null
                    const dbPost= await blogServices.createPost({
                        ...data,
                        featuredimage:file?.$id,
                        userid:userData?.$id
                    })
                    if(dbPost){
                        navigate(`/post/${dbPost.$id}`)
                    }
                }


        } catch (error) {
            console.log("Error :: PostSubmit :: ",error);  
        }
    }

    const slugTransform = useCallback((value)=>{
        if(value && typeof value ==="string"){
        return value
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "-")
        }
        return ""
    },[])

    useEffect(() => {
      const subscription=watch((value,{name})=>{
        if(name==="title"){
                setValue("slug",slugTransform(value.title),{shouldValidate:true})
        }
      })
    
      return () => {
        subscription.unsubscribe()
      }
    }, [watch,slugTransform,setValue])
    

  return (
    <div className='bg-gradient-to-br from-blue-100 to-purple-200 pt-8 pb-8 dark:from-gray-900 dark:to-gray-800'>
  <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 shadow-sm shadow-gray-500 dark:shadow-white rounded-xl">
    <form onSubmit={handleSubmit(postSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        {post ? "Edit Post" : "Create Post"}
      </h2>

      {/* Title */}
      <div>
        <Input
          label="Title"
          type="text"
          className="w-full bg-white dark:bg-gray-800 dark:text-white border dark:border-gray-700"
          {...register("title", { required: true })}
        />
      </div>

      {/* Slug */}
      <div>
        <Input
          label="Slug"
          type="text"
          className="w-full bg-white dark:bg-gray-800 dark:text-white border dark:border-gray-700"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
          }}
        />
      </div>

      {/* Content */}
      <div>
        <RTE
          name="content"
          label="Content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>

      {/* Image Upload */}
      <div>
        <Input
          label="Featured Image"
          type="file"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          className="w-full dark:text-white"
          {...register("image", { required: !post })}
        />
      </div>

      {/* Preview Image */}
      {post && (
        <div>
          <img
            src={imageServices.imagePreview(post.featuredimage)}
            alt={post.title}
            className="w-full h-64 object-contain rounded-lg shadow"
          />
        </div>
      )}

      {/* Status */}
      <div>
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="w-full bg-white dark:bg-gray-800 dark:text-white border dark:border-gray-700"
          {...register("status", { required: true })}
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          className={`w-full px-6 py-3 text-white font-semibold rounded-lg ${
            post ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
          } transition duration-200`}
        >
          {post ? "Edit Post" : "Submit Post"}
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

export default PostForm