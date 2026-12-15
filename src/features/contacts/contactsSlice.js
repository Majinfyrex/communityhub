import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchContacts = createAsyncThunk('contacts/fetchContacts', async () => {
  const data = await apiGet('/contacts/index.php')
  return data.contacts
})

// la liste des utilisateurs du projet, pour pouvoir les ajouter en contact
export const fetchUsers = createAsyncThunk('contacts/fetchUsers', async () => {
  const data = await apiGet('/users/index.php')
  return data.users
})

export const sendContactRequest = createAsyncThunk(
  'contacts/sendContactRequest',
  async (receiverId, { dispatch }) => {
    await apiPost('/contacts/store.php', { receiver_id: receiverId })
    dispatch(fetchContacts())
  },
)

export const acceptContact = createAsyncThunk(
  'contacts/acceptContact',
  async (contactId, { dispatch }) => {
    await apiPost('/contacts/accept.php', { contact_id: contactId })
    dispatch(fetchContacts())
  },
)

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    list: [],
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchContacts.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchContacts.fulfilled, (state, action) => {
      state.loading = false
      state.list = action.payload
    })
    builder.addCase(fetchContacts.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.users = action.payload
    })
  },
})

export default contactsSlice.reducer
