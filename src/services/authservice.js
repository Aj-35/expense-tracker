import API from "../api/etapi"

export const registerUser = (user) => API.post("/register",user)

export const loginUser = (Credentials) => API.post("/auth/login",Credentials)

export const getUser = (id) => API.get(`/users/${id}`)

export const updateUser = (id,profile) => API.put(`/users/${id}`,profile)
