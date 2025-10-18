import { useState,useEffect } from 'react'
import authService from './appwrite/auth'
import { useDispatch,useSelector } from 'react-redux'
import { logIn, logOut } from './store/authSlice'
import { RouterProvider,createBrowserRouter,createRoutesFromElements,Route } from 'react-router-dom'
import { Layout,SignIn,SignUp,AddPost,EditPost,Home, Post } from './pages'
import './App.css'

function App() {

  const [loading, setLoading] = useState(true)
  const dispatch=useDispatch()
  let themeStatus=useSelector((state)=>state.theme.theme)


  useEffect(() => {
      authService.getCurrentUser()
      .then((userData)=>{
        if(userData){
          dispatch(logIn({userData}))
        }else{
          dispatch(logOut())
        }
      })
      .catch((error)=>console.log("useEffect :: Error",error))
      .finally(()=>setLoading(false))
  }, [])

  useEffect(() => {
    let html=document.querySelector("html");
    html.classList.remove("light","dark")
    html.classList.add(themeStatus)
  }, [themeStatus])
  
  
  const router= createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
       <Route path='' element={<Home/>}/>
      <Route path='sign-in' element={<SignIn/>}/>
      <Route path='sign-up' element={<SignUp/>}/>
      <Route path='add-post' element={<AddPost/>}/>
      <Route path='edit-post/:slug' element={<EditPost/>}/>
      <Route path='post/:slug' element={<Post/>}/>
    </Route>
  ))

  return (!loading)? (
    <RouterProvider router={router} />
  ):null
}

export default App
