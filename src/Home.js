import React from 'react'
import {Link, useNavigate} from 'react-router-dom'

const Home = ({handleAdd, handleminus, count}) => {

  const navigate = useNavigate()

  const handleLogout = () =>{
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div>
        <header>
        <Link to="/login"><button>Login</button> </Link>
        </header>
        <header className="App-header">
        <p>You clicker {count} times</p>

        <div className='container'>
          <input type='text' placeholder='Enter your Expense'></input>
          <button>Add</button>
        </div>
        <div className='container'>
          <p>expense 1</p> 
          <button onClick={handleAdd}>+</button>
          <button onClick={handleminus}> - </button>
        </div>

        <button onClick={handleLogout}>Logout</button>


      </header>
    </div>
  )
}

export default Home