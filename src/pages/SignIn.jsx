import React from 'react'
import { useNavigate,Link } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { Input } from '../components'
import { useForm } from 'react-hook-form'
import authService from '../appwrite/auth'
import { logIn } from '../store/authSlice'

function SignIn() {

  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm()
  const dispatch=useDispatch()
  const navigate=useNavigate()

  async function loginSubmit(data){
    try {
        const session = await authService.signIn(data)
        if(session){
          const userData=await authService.getCurrentUser()
            if(userData){
              dispatch(logIn({userData}))
              navigate("/")
            }

          }
    } catch (error) {
      console.log("loginSubmit :: error :: ",error);
      
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 p-4">
  <form 
    onSubmit={handleSubmit(loginSubmit)} 
    className="bg-white dark:bg-gray-900 shadow-md rounded-2xl p-8 w-full max-w-md"
  >
    <h2 className="text-3xl font-bold mb-6 text-center text-blue-600 dark:text-blue-400">Sign In</h2>

    {/* Email Field */}
    <div className="mb-4">
      <Input 
        label="Email" 
        type="email"  
        placeholder="Enter your Email..."
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Not a valid email!",
          },
        })}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
    </div>

    {/* Password Field */}
    <div className="mb-6">
      <Input 
        label="Password" 
        type="password"  
        placeholder="Enter your Password..."
        {...register("password", {
          required: "Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            message: "Not a valid password!",
          },
        })}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
    </div>

    {/* Submit Button */}
    <button 
      type="submit"
      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold font-sans py-2 px-4 rounded-lg transition-all duration-200"
      disabled={isSubmitting}
    >
      {isSubmitting ? "Submitting..." : "Submit"}
    </button>
  </form>
</div>


  )
}

export default SignIn