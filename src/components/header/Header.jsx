import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logOut } from '../../store/authSlice'
import ThemeBtn from '../ThemeBtn'

function Header() {

  let authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  let navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    },
    {
      name: "Sign In",
      slug: "/sign-in",
      active: !authStatus,
    },
    {
      name: "Sign Up",
      slug: "/sign-up",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    }
  ]

  return (
    <nav className="h-[8vh] shadow-gray-500 dark:shadow-gray-800 shadow-sm flex justify-between m-0 p-0 bg-white dark:bg-gray-900">
  <h1 className="text-[2rem] font-bold text-blue-500 font-sans mx-8">
    <span className="text-black dark:text-white">Super</span>Devs
  </h1>
  <ul className="flex gap-6 list-none justify-center items-center mx-8">
    {navItems.map((item) =>
      item.active ? (
        <li key={item.name}>
          <NavLink
            to={item.slug}
            className={({ isActive }) =>
              `px-4 py-2 rounded-full text-[16px] font-semibold transition-colors duration-300 shadow-md
              ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`
            }
          >
            {item.name}
          </NavLink>
        </li>
      ) : null
    )}
    {authStatus && (
      <li>
        <button
          type="button"
          onClick={() => {
            authService.signOut().then((response) => {
              if (response) dispatch(logOut());
              navigate("/sign-in");
            });
          }}
          className="px-4 py-2 rounded-full text-[16px] font-semibold transition-colors duration-300 shadow-md hover:bg-blue-500 hover:text-white dark:text-gray-300 dark:hover:bg-blue-500"
        >
          Sign Out
        </button>
      </li>
    )}
    <li>
      <ThemeBtn />
    </li>
  </ul>
</nav>

  )
}

export default Header