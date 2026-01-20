import React, { useEffect , useState } from 'react'

const FatchApi = () => {

    let [users , setUsers ] = useState([])
    useEffect(() => {
        let fetchdata = async () => {
            let data = await fetch('https://jsonplaceholder.typicode.com/users')
            data = await data.json()
            console.log(data)
            setUsers(data)
        }
        fetchdata()
    },[])
  return (
    <>
        {users.map((user)=> <div style={{border: '2px solid black ', margin :'10px',textAlign :"center"}}>
            <h4> username: {user.username}</h4>
            <h4> Email: {user.email}</h4>
            <pre>
                <h4> Adress Info : 
                    City : {user.address.city}
                    street : {user.address.street}
                    suite : { user.address.suite}
                    zipcode : {user.address.zipcode}
                </h4>
            </pre>
            <h4> Company Name : {user.company.name} </h4>
        </div>
        )}
    </>
  )
}

export default FatchApi
