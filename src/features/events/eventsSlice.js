import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

// l'api ignore les filtres vides
export const fetchEvents = createAsyncThunk('events/fetchEvents', async (filters) => {
  const params = new URLSearchParams(filters)
  const data = await apiGet('/events/index.php?' + params)
  return data.events
})

export const fetchEvent = createAsyncThunk('events/fetchEvent', async (id) => {
  const data = await apiGet('/events/show.php?id=' + id)
  return data.event
})

export const registerToEvent = createAsyncThunk('events/registerToEvent', async (values, { dispatch }) => {
  await apiPost('/events/register.php', values)
  // on recharge l'événement pour mettre à jour le nombre de participants
  dispatch(fetchEvent(values.event_id))
})

const eventsSlice = createSlice({
  name: 'events',
  initialState: {
    list: [],
    current: null,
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
    // on vide l'ancien événement pour ne pas l'afficher pendant le chargement
    builder.addCase(fetchEvent.pending, (state) => {
      state.current = null
      state.error = null
    })
    builder.addCase(fetchEvent.fulfilled, (state, action) => {
      state.current = action.payload
    })
    builder.addCase(fetchEvent.rejected, (state, action) => {
      state.error = action.error.message
    })
  },
})

export default eventsSlice.reducer
