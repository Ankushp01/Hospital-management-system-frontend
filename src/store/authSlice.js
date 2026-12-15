import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    status: false,
    data: null,
    accessToken: null,
    initializing: true,
};

const authSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const payload = action.payload || {};
            state.status = true;
            state.data = payload.user ?? payload;
            if (payload.accessToken !== undefined) {
                state.accessToken = payload.accessToken;
            }
            state.initializing = false;
        },
        setAccessToken: (state, action) => {
            state.accessToken = action.payload || null;
        },
        setInitializing: (state, action) => {
            state.initializing = Boolean(action.payload);
        },
        logout: (state) => {
            state.status = false;
            state.data = null;
            state.accessToken = null;
            state.initializing = false;
        },
    },
});

export const { login, setAccessToken, setInitializing, logout } = authSlice.actions;

export default authSlice.reducer;
