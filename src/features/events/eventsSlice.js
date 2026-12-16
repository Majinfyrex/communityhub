import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet } from '../../services/api'

// l'api ignore les filtres vides
export const fetchEvents = createAsyncThunk('events/fetchEvents', async (filters) => {
  const params = new URLSearchParams(filters)
  const data = await apiGet('/events/index.php?' + params)
  return data.events
})

const eventsSlice = createSlice({
  name: 'events',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchEvents.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchEvents.fulfilled, (state, action) => {
      state.loading = false
      state.list = action.payload
    })
    builder.addCase(fetchEvents.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
  },
})

export default eventsSlice.reducer
