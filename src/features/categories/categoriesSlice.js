import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGet, apiPost } from '../../services/api'

export const fetchCategories = createAsyncThunk('categories/fetchCategories', async () => {
  const data = await apiGet('/categories/index.php')
  return data.categories
})

export const addCategory = createAsyncThunk('categories/addCategory', async (values, { dispatch }) => {
  await apiPost('/categories/store.php', values)
  dispatch(fetchCategories())
})

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.loading = false
      state.list = action.payload
    })
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
  },
})

export default categoriesSlice.reducer
