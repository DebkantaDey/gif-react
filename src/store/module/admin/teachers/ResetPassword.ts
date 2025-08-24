import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import apis  from '../../../apis/auth'
import axios from 'axios'

interface User {
    // Add user properties here based on your API response
    [key: string]: any
}

interface ResetPasswordState {
    user: User | null;
    isLoading: boolean;
    error: string;
}

const initialState: ResetPasswordState = {
    user: null,
    isLoading: false,
    error: ""
}

export const resetPassword = createAsyncThunk<User, any, { rejectValue: any }>(
    'admin/teachers/resetPassword',
    async (data, thunkAPI) => {
        console.log("reset password data:", data)
        try {
            const response = await axios.post(apis.RESETPASSWORD, data)
            return response.data
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response.data)
        }
    }
)

const teacherresetPasswordSlice = createSlice({
    name: 'teacherResetPassword',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(resetPassword.pending, (state) => {
            state.isLoading = true
            state.error = ''
        })
        builder.addCase(resetPassword.fulfilled, (state, action) => {
            state.isLoading = false
            state.user = action.payload
            state.error = ''
        })
        builder.addCase(resetPassword.rejected, (state, action) => {
            state.isLoading = false
            state.error = action.payload
            state.user = null
        })
    }
})

export default teacherresetPasswordSlice.reducer