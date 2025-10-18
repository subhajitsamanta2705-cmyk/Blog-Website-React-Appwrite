import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Input } from '../components'
import authService from '../appwrite/auth'
import { logIn, logOut } from '../store/authSlice'


function SignUp() {

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function createAccount(data) {
    try {
      const user = await authService.signUp(data)
      if (user) {
        const userData = await authService.getCurrentUser()
        if (userData) {
          dispatch(logIn({ userData }))
          navigate("/")
        } else {
          dispatch(logOut())
        }
      }
    } catch (error) {
      console.log("errors :: createAccount:: ", error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-500 dark:text-blue-400">Sign Up</h1>
        <form onSubmit={handleSubmit(createAccount)}>
          {/* Username Field */}
          <div className="mb-4">
            <Input
              label="Username:"
              type="text"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Username..."
              {...register("username", {
                required: "Username is required",
                pattern: {
                  value: /^[a-zA-Z0-9](?:[a-zA-Z0-9_]{1,18}[a-zA-Z0-9])?$/,
                  message: "Not a valid username!"
                }
              })}
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>}
          </div>

          {/* Email Field */}
          <div className="mb-4">
            <Input
              label="Email:"
              type="email"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your Email..."
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Not a valid email!"
                }
              })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <Input
              label="Password:"
              type="password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Password..."
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message: "Password must be at least 8 characters and include an uppercase letter, number, and special character!"
                }
              })}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 px-4 bg-blue-500 text-white font-sans font-semibold rounded-md focus:outline-none ${isSubmitting ? 'bg-blue-300' : 'hover:bg-blue-600'}`}
          >
            {isSubmitting ? "Submitting..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>


  )
}

export default SignUp