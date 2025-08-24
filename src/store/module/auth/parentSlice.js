import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apis from "../../apis/parent";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Updated initialState
const initialState = {
    parentDetails: null,
    parentDetailsById: "",
    accessToken: localStorage.getItem('accessToken') || null,
    isLoading: false,
    parentLoading: false,
    error: {
        login: null,
        userData: null,
        logout: null,
        getChildren: null,
        updateParent: null,
        addChild: null,
        updateChild: null,
        updateChildImg: null,
    },
    genderWatched: '',
    children: [],
    childUpdateStatus: null,
    childAddStatus: null,
    parentUpdateStatus: null,
    childImgUpdateStatus: null,
};

// Async thunks for each API
export const getChildren = createAsyncThunk(
    'parent/get-children',
    async (_, { rejectWithValue }) => {
        try {
            const response = await apis.getChildren();
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const updateParent = createAsyncThunk(
    'parent/update-parent',
    async (parentData, { rejectWithValue }) => {
        try {
            const response = await apis.updateParent(parentData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const addChild = createAsyncThunk(
    'parent/add-child',
    async (childData, { rejectWithValue }) => {
        try {
            const response = await apis.addChild(childData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const updateChild = createAsyncThunk(
    'parent/update-child',
    async (childData, { rejectWithValue }) => {
        try {
            const response = await apis.updateChild(childData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const updateChildImg = createAsyncThunk(
    'parent/update-child-image',
    async ({ childId, imageData }, { rejectWithValue }) => {
        try {
            const response = await apis.updateChildImg(childId, imageData);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

export const parentSlice = createSlice({
    name: 'parent',
    initialState,
    reducers: {
        setGender(state, action) {
            state.genderWatched = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // GET_CHILD
            .addCase(getChildren.pending, (state) => {
                state.isLoading = true;
                state.error.getChildren = null;
            })
            .addCase(getChildren.fulfilled, (state, action) => {
                state.isLoading = false;
                state.children = action.payload;
            })
            .addCase(getChildren.rejected, (state, action) => {
                state.isLoading = false;
                state.error.getChildren = action.payload;
            })
            // UPDATE_PARENT
            .addCase(updateParent.pending, (state) => {
                state.parentLoading = true;
                state.error.updateParent = null;
                state.parentUpdateStatus = null;
            })
            .addCase(updateParent.fulfilled, (state, action) => {
                state.parentLoading = false;
                state.parentDetails = action.payload;
                state.parentUpdateStatus = 'success';
            })
            .addCase(updateParent.rejected, (state, action) => {
                state.parentLoading = false;
                state.error.updateParent = action.payload;
                state.parentUpdateStatus = 'failed';
            })
            // ADD_CHILD
            .addCase(addChild.pending, (state) => {
                state.isLoading = true;
                state.error.addChild = null;
                state.childAddStatus = null;
            })
            .addCase(addChild.fulfilled, (state, action) => {
                state.isLoading = false;
                state.children.push(action.payload);
                state.childAddStatus = 'success';
            })
            .addCase(addChild.rejected, (state, action) => {
                state.isLoading = false;
                state.error.addChild = action.payload;
                state.childAddStatus = 'failed';
            })
            // UPDATE_CHILD
            .addCase(updateChild.pending, (state) => {
                state.isLoading = true;
                state.error.updateChild = null;
                state.childUpdateStatus = null;
            })
            .addCase(updateChild.fulfilled, (state, action) => {
                state.isLoading = false;
                const idx = state.children.findIndex(child => child.id === action.payload.id);
                if (idx !== -1) state.children[idx] = action.payload;
                state.childUpdateStatus = 'success';
            })
            .addCase(updateChild.rejected, (state, action) => {
                state.isLoading = false;
                state.error.updateChild = action.payload;
                state.childUpdateStatus = 'failed';
            })
            // UPDATE_CHILD_IMG
            .addCase(updateChildImg.pending, (state) => {
                state.isLoading = true;
                state.error.updateChildImg = null;
                state.childImgUpdateStatus = null;
            })
            .addCase(updateChildImg.fulfilled, (state, action) => {
                state.isLoading = false;
                const idx = state.children.findIndex(child => child.id === action.payload.id);
                if (idx !== -1) state.children[idx] = action.payload;
                state.childImgUpdateStatus = 'success';
            })
            .addCase(updateChildImg.rejected, (state, action) => {
                state.isLoading = false;
                state.error.updateChildImg = action.payload;
                state.childImgUpdateStatus = 'failed';
            });
    },
});

export const { setGender } = parentSlice.actions;
export default parentSlice.reducer;