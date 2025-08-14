import { useState } from 'react'

type AuthUser = {
  name: string
  email: string
}

export const User = () => {
  //Telling It Can Be Either Auth User Or Null
  const [user, setUser] = useState<AuthUser>({}as AuthUser)
  const handleLogin = () => {
    setUser({
      name: 'Vishwas',
      email: 'vishwas@example.com'
    })
  }
  return (
    <div>
      <button onClick={handleLogin}>Login</button>
      <div>User name is {user.name}</div>
      <div>User email is {user.email}</div>
    </div>
  )
}