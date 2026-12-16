import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

// l'api ignore les filtres vides
export const fetchEvents = createAsyncThunk('events/fetchEvents', async (filters) => {
  const params = new URLSearchParams(filters)
  const data = await apiGet('/events/index.php?' + params)
  return data.events
})

// l'api renvoie l'événement et ses messages
export const fetchEvent = createAsyncThunk('events/fetchEvent', async (id) => {
  return await apiGet('/events/show.php?id=' + id)
})

export const registerToEvent = createAsyncThunk('events/registerToEvent', async (values, { dispatch }) => {
  await apiPost('/events/register.php', values)
  // on recharge l'événement pour mettre à jour le nombre de participants
  dispatch(fetchEvent(values.event_id))
})

export const addEventMessage = createAsyncThunk('events/addEventMessage', async (values, { dispatch }) => {
  await apiPost('/events/message.php', values)
  dispatch(fetchEvent(values.event_id))
})

// les 4 listes du dashboard : mes inscriptions et mes événements, en cours et passés
export const fetchMyEvents = createAsyncThunk('events/fetchMyEvents', async (userId) => {
  const registered = '/events/index.php?registered_user_id=' + userId
  const created = '/events/index.php?creator_id=' + userId

  const [registeredUpcoming, registeredPast, createdUpcoming, createdPast] = await Promise.all([
    apiGet(registered + '&date_filter=upcoming'),
    apiGet(registered + '&date_filter=past'),
    apiGet(created + '&date_filter=upcoming'),
    apiGet(created + '&date_filter=past'),
  ])

  return {
    registeredUpcoming: registeredUpcoming.events,
    registeredPast: registeredPast.events,
    createdUpcoming: createdUpcoming.events,
    createdPast: createdPast.events,
  }
})

const eventsSlice = createSlice({
  name: 'events',
  initialState: {
    list: [],
    current: null,
    messages: [],
    myEvents: null,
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
    builder.addCase(fetchEvent.pending, (state, action) => {
      // si on change d'événement on vide l'ancien pour ne pas l'afficher pendant le chargement
      if (state.current?.id !== Number(action.meta.arg)) {
        state.current = null
      }
      state.error = null
    })
    builder.addCase(fetchEvent.fulfilled, (state, action) => {
      state.current = action.payload.event
      state.messages = action.payload.messages
    })
    builder.addCase(fetchEvent.rejected, (state, action) => {
      state.error = action.error.message
    })
    builder.addCase(fetchMyEvents.pending, (state) => {
      state.error = null
    })
    builder.addCase(fetchMyEvents.fulfilled, (state, action) => {
      state.myEvents = action.payload
    })
    builder.addCase(fetchMyEvents.rejected, (state, action) => {
      state.error = action.error.message
    })
  },
})

export default eventsSlice.reducer
