import { configureStore } from "@reduxjs/toolkit";
import authSlice from './module/auth/authSlice';
import parentSlice from './module/auth/parentSlice';


const store=configureStore({
    reducer: {
        auth: authSlice,
        parent: parentSlice,
    }
})

export default store