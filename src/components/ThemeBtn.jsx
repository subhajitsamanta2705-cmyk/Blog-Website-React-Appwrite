import React from 'react'
import { useDispatch } from 'react-redux'
import { changeTheme } from '../store/themeSlice';

function ThemeBtn() {

    const dispatch=useDispatch();

  return (
    <div className="flex items-center justify-center p-4">
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer"
            onChange={(e)=>{
                let newTheme=e.currentTarget.checked? "dark":"light"
                dispatch(changeTheme(newTheme))
            }}
        />
        <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer dark:bg-gray-600 peer-checked:bg-blue-600 transition duration-300"></div>
        <div className="absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 peer-checked:translate-x-6"></div>
      </label>
    </div>
  )
}

export default ThemeBtn