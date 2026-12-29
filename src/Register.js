import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from './services/authservice'

const Register = () => {

  const [username,setUsername] = useState('')
  /* const [email,setEmail] = useState('') */
  const [password,setPassword] = useState('')
  const [error,setError] = useState("")
  const navigate = useNavigate()


  const handleRegister = async (event) => {
    event.preventDefault()

    try{
      await registerUser({username,password})
      navigate("/login")
    }
    catch(error){
      setError(error.response?.data || "Registration failed")
    }
  }

  return (
    <div>
      <header>
          <Link to='/'> <button>Home</button> </Link>
        </header>

      <form onSubmit={handleRegister}>

        <input 
          type="text" 
          placeholder='Enter your username'
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        {/* <input 
          type="email" 
          placeholder='Enter your E-mail'
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required  
        /> */}

        <input 
          type="password" 
          placeholder='Enter you Password'
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required 
        />
        
        {error && <p>{error}</p>}
        <button type='submit'> Register</button>
      </form>
        
        
    </div>
  )
}

export default Register