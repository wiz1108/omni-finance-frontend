import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    email: '',
};
export const userSlice = createSlice({
    name: 'user',
    initialState,
    extraReducers: (builder) => {
        builder;
    },
    reducers: {},
});
export const { reducer } = userSlice;
