import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchMySkills = createAsyncThunk('skills/fetchMySkills', async (userId) => {
  const data = await apiGet('/skills/index.php?user_id=' + userId)
  return data.skills
})

export const addSkill = createAsyncThunk('skills/addSkill', async (values) => {
  return await apiPost('/skills/store.php', values)
})

const skillsSlice = createSlice({
  name: 'skills',
  initialState: {
    mySkills: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchMySkills.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchMySkills.fulfilled, (state, action) => {
      state.loading = false
      state.mySkills = action.payload
    })
    builder.addCase(fetchMySkills.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
  },
})

export default skillsSlice.reducer
