import React from 'react'
import {Link} from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {loginUser} from './services/authservice'


const Login = () => {
  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()

    try{
      const response = await loginUser({username , password})

      localStorage.setItem("token", response.data.token)

      navigate("/dashboard");
    }
    catch(error){
      setError(error.response?.data || "Login failed")
    }
  }
  return (
    <div>
        <header>
          <Link to='/'> <button>Home</button> </Link>
        </header>

        <form onSubmit={handleLogin}>
          <input 
            placeholder='Enter your E-mail'
            type='name'
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <input 
            placeholder='Enter your Password'
            type='password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required 
          />

          {error && <p>{error}</p>}

          <button type='submit'>Login</button>
        </form>

        <p>Don't have a account</p><br />
        <Link to='/register'> <button>Register</button> </Link>
    </div>
  )
}

export default Login