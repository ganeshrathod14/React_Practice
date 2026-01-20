import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [count , setCount] = useState(0)
  return (
    <div  className='count-body'>
        <p id='para'> You Have Clicked {count} Times </p>
        <button id='btn'  onClick={()=> { setCount (count+1)}}>Click Here</button>
    </div>
  )
}

export default Counter