import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet } from '../../services/api'

// l'api renvoie les messages reçus par défaut
export const fetchMessages = createAsyncThunk('messages/fetchMessages', async () => {
  const data = await apiGet('/messages/index.php')
  return data.messages
})

const messagesSlice = createSlice({
  name: 'messages',
  initialState: {
    received: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchMessages.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchMessages.fulfilled, (state, action) => {
      state.loading = false
      state.received = action.payload
    })
    builder.addCase(fetchMessages.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
  },
})

export default messagesSlice.reducer
