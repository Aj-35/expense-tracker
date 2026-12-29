import React, { useEffect, useState } from 'react'
import { getUser, updateUser } from './services/authservice'

const Settings = () => {
  const [showForm,setShowForm] = useState(false)
  const [profile,setProfile] = useState('')
  const [error,setError] = useState('')


  const userId = localStorage.getItem("userId")


  useEffect(() => {
    const loadProfile = async () => {
      try{
        const response = await getUser(userId)
        setProfile(response.data)
      }
      catch(error){
        setError("Could not load profile")
      }
    }

    if(userId) loadProfile()
  },[userId])


  const handleSubmit = async(event) => {
    event.preventDefault()

    try{
      const response = await updateUser(userId,profile)
      setProfile(response.date)
      setShowForm(false)
    }
    catch(error){
      setError("Could not update Profile")
    }
  }

  if(!profile) <p>Loading Profile....</p>

  return (
    <div>
        <h1>Settings</h1>

        <div>
          <label>
            <span>Name</span>
            <span>{profile.name}</span>
          </label><br />
          <label>
            <span>Email</span>
            <span>{profile.email}</span>
          </label><br />
          <label>
            <span>Currency</span>
            <span>{profile.currency}</span>
          </label><br />
          <button onClick={() => setShowForm(true)}>Edit</button>
        </div>

        {showForm &&
          <form onSubmit={handleSubmit}>
            <label>
              <span>Name</span>
              <input 
                type="text"
                value={profile.name}
                onChange={(event) => setProfile({...profile , name :event.target.value})}
              />

              {/* <span>Email</span>
              <input 
                type="text" 
                value={profile.email}
                onChange={(event) => setProfile({...profile, email: event.target.value })}
              /> */}

              <span>Currency</span>
              <select
                value={profile.currency}
                onChange={(event) => 
                  setProfile({...profile, currency: event.target.value})
                }
              >
                <option value="india">Indian Rupee (INR)</option>
                <option value="usa">US Dollar USD()</option>
              </select>

              <button type='submit'>Save Changes</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>

            </label>
          </form>
        }
        {error && <p>{error}</p>}
    </div>
  )
}

export default Settings