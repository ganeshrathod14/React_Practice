import React, { useEffect , useState } from 'react'

const UseEffectDemo = () => {
    let [color,setColor] = useState ('gray')
    let [c, setC] = useState (1)

    useEffect(()=>{
        console.log("UseEffect hook run on every rendering")
    })

    useEffect(()=> {
        console.log("useEffect hook run only 1st rendering")
    })

    useEffect(()=>{
        console.log('UseEffect hook run only 1st rendering')
    })

    useEffect(()=>{
        console.log('useEffect')
        document.body.style.backgroundColor = color
    },[color])
  return (
    <div>
      <select name='' id='' onChange={(e) => 
        setColor(e.target.value)
      }>
        <option value=''> ----- select color ----- </option>
        <option value='red'> Red </option>
        <option value='green'> Green </option>
        <option value='yellow'> Yellow </option>
        <option value='blue'> Blue </option>
      </select>
      <h3> Count : {c} </h3>
      <button onClick={()=>{ setC(c+1)} } > Change  </button>
    </div>
  )
}

export default UseEffectDemo
