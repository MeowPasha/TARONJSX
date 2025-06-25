import { configureStore } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit'
import { unknownUser } from './types/User.interface';

const userSlice = createSlice({
    name: 'user',
    initialState: unknownUser,
    reducers: {
        login: state => {
            return state
        },
        logout: () => {
            return unknownUser
        }
    }
})

export const store = configureStore({
    reducer: {
        user: userSlice.reducer,
    },
});

export const { login, logout } = userSlice.actions