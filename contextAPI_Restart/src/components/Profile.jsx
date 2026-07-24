import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

const Profile = () => {
  
  const {user} = useContext(UserContext)

  if(!user) return <div>Please login first</div>

  return <div>Welcome to your profile{user.username}</div>
}

export default Profile