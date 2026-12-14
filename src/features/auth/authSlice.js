import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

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

export const logout = createAsyncThunk('auth/logout', async () => {
  // même si l'appel à l'api échoue on déconnecte quand même en local
  try {
    await apiPost('/auth/logout.php')
  } catch (error) {
    console.error(error)
  }
  localStorage.removeItem('token')
  localStorage.removeItem('user')
})

// recharge le profil depuis l'api (par exemple après le passage premium)
export const fetchMe = createAsyncThunk('auth/fetchMe', async () => {
  const data = await apiGet('/users/me.php')
  localStorage.setItem('user', JSON.stringify(data.user))
  return data.user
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
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null
      state.token = null
    })
    builder.addCase(fetchMe.fulfilled, (state, action) => {
      state.user = action.payload
    })
  },
})

export default authSlice.reducer
