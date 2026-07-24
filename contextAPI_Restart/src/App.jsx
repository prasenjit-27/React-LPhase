import React from 'react'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

const App = () => {
  return (
    <UserContextProvider>

      <h2>This is the header inside app</h2>
      <Login/>
      <Profile/>


    </UserContextProvider>
  )
}

export default App