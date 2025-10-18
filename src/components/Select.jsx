import React,{useId} from 'react'

function Select({label,className="",options=[],...props},ref) {

    const id=useId()

  return (
    <>
    {label && <label htmlFor={id}>{label}</label>}
    <select  id={id} className={`${className}`} {...props} ref={ref}>
       {options.length>0? (
        options.map((item)=>(
            <option value={item} key={item}>{item}</option>
        ))
       ):null}
    </select>
    </>
  )
}

export default Select