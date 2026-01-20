import React, { useState } from 'react'

const Calculatorx = () => {
    const [ num1,setNum1] = useState ('');
    const [num2,setNum2] = useState ('');
    const[ result,setResult] = useState(null)

    const calculate = (operator) =>
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h2> Calculator </h2>
      <input type="number"
      value={num1}
      onChange={(e)=> setNum1(e.target.value)}
      placeholder='Enter First number'
    />
    <input type="number" 
    value={num2}
    onChange={(e) => setNum2(e.target.value)}
    placeholder='Enter second Number'
    />
    <br></br>
    <button onClick={() => calculate ('+')}> + </button>
    <button onClick={() => calculate ('-')}> - </button>
    <button onClick={() => calculate ('*')}> * </button>

    <h3> Result : {result !== null ? result : "_"} </h3>
    </div>
  )
}

export default Calculatorx
