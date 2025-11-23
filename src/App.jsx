import { useState } from 'react'
import './App.css'
import Login from './Components/Login'

function App() {

  return (
    <>
      {/* <Login subText="login" type="login" /> */}
      <Login subText="register" type="signUp" />
    </>
  )
}

export default App
