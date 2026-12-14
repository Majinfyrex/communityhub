import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiPost } from '../../services/api'

// au démarrage on récupère l'utilisateur déjà connecté (s'il y en a un)
function getSavedUser() {
  const saved = localStorage.getItem('user')
  if (saved) {
    return JSON.parse(saved)
  }
  return null
}

export const registerUser = createAsyncThunk('auth/register', async (values) => {
  return await apiPost('/auth/register.php', values)
})

export const login = createAsyncThunk('auth/login', async (values) => {
  const data = await apiPost('/auth/login.php', values)
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify(data.user))
  return data
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: getSavedUser(),
    token: localStorage.getItem('token'),
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.user = action.payload.user
      state.token = action.payload.token
    })
  },
})

export default authSlice.reducer
