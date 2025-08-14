import React,{useState} from 'react'

export const LoggedIn = () => {
    const[isLoggedIn,setIsLoggesin]=useState(false)
     const handeleLogin=()=>{
        setIsLoggesin(true)
     }
    const handeleLogout=()=>{
        setIsLoggesin(false)
     }
  return (
    <div>
        <button onClick={handeleLogin}>Login In</button>
        <button onClick={handeleLogout}>Log Out</button>
        User is {isLoggedIn?'Logged In':'Log Out'}
    </div>
  )
}
