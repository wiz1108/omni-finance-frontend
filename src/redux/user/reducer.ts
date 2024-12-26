import { createSlice } from '@reduxjs/toolkit'
import { User } from './types'

const initialState: User = {
  email: '',
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  extraReducers: (builder) => {
    builder
  },
  reducers: {},
})

export const { reducer } = userSlice