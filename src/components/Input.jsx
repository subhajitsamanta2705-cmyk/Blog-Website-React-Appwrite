import React,{useId,forwardRef} from 'react'

function Input({label,type="text",className="",...props},ref) {

    const id=useId()

  return (
    <>
    {label && <label className="font-sans dark:text-white"htmlFor={id}>{label}</label>}
    <input type={type} className={`${className} shadow-gray-400 shadow-sm border-none font-sans px-1.5`} id={id} ref={ref} {...props}  />
    </>
  )
}

export default forwardRef(Input)