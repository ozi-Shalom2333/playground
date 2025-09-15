import React, { useContext } from 'react'
import UserContext from './UserContext'

const ContextUser = () => {

 const User = useContext(UserContext)

  return (
    <div>
      <h1> Hello {User}!</h1>
    </div>
  )
}

export default ContextUser
