import React, { useState } from 'react'

const FormHandle = () => {
    let [uname, setUname ] = useState ("");

    const frmSubmit = (e) => {
        e.preventDefault()
        alert("hello :" + uname)
    }
  return (
    <div>
        <form onSubmit={frmSubmit}>
            <div>
                username : <input type='text' value={uname} onChange={(e) => { setUname (e.target.value)}}></input>
            </div>
            <div>
                Email : <input type='text' value={uname} onChange={(e) => { setUname (e.target.value)}}></input>
            </div>
            <div>
                Password : <input type='text' value={uname} onChange={(e) => { setUname (e.target.value)}}></input>
            </div>
            <div>
                    <input type='submit' value={"Register"}></input>
            </div>
        
        </form>
    </div>
  )
}

export default FormHandle
