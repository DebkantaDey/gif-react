import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import apis from '../../apis/teacher';

// Async thunks
export const getTeacherProfile = createAsyncThunk(
    'teacher/getTeacherProfile',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(apis.GET_TEACHER);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const updateTeacherImage = createAsyncThunk(
    'teacher/updateTeacherImage',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await axios.post(apis.UPDATE_TEACHER_IMG, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const updateTeacherProfile = createAsyncThunk(
    'teacher/updateTeacherProfile',
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.post(apis.UPDATE_TEACHER, data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

const initialState = {
    teacher: null,
    loading: false,
    error: null,
};

const teacherSlice = createSlice({
    name: 'teacher',
    initialState,
    reducers: {
        clearTeacher(state) {
            state.teacher = null;
            state.loading = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Get Teacher
            .addCase(getTeacherProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getTeacherProfile.fulfilled, (state, action) => {
                state.teacher = action.payload;
                state.loading = false;
                state.error = null;
            })
            .addCase(getTeacherProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Update Teacher Image
            .addCase(updateTeacherImage.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateTeacherImage.fulfilled, (state, action) => {
                state.teacher = { ...state.teacher, ...action.payload };
                state.loading = false;
                state.error = null;
            })
            .addCase(updateTeacherImage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Update Teacher Profile
            .addCase(updateTeacherProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateTeacherProfile.fulfilled, (state, action) => {
                state.teacher = { ...state.teacher, ...action.payload };
                state.loading = false;
                state.error = null;
            })
            .addCase(updateTeacherProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearTeacher } = teacherSlice.actions;

export default teacherSlice.reducer;