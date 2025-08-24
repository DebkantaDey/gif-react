import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { RootState } from "../store";
import axios from "axios";
import apis from "../../apis/auth";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const initialState = {
    userDetails: null,
    userDetailsById: "",
    accessToken: localStorage.getItem('accessToken') || null,
    isLoading: false,
    authLoading: false,
    error: {
        login: null,
        userData: null,
        logout: null,
    },
    genderWatched: '',
    children: [],
    teacherDetails: null,
};

// Async thunk for post login
export const login = createAsyncThunk(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const formData = {
                email: credentials.email,
                password: credentials.password,
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.LOGIN,
                formData
            );

            // Store accessToken in localStorage
            if (response.data.data.accessToken) {
                localStorage.setItem('accessToken', response.data.data.accessToken);
            }

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for post google Login
export const googleLogin = createAsyncThunk(
    'auth/googleLogin',
    async (payload, { rejectWithValue }) => {
        try {
            console.log("google login payload", payload);
            const formData = {
                credential: payload?.credential,
                role: payload?.userType
            };
            // const formData = {
            //     name: payload.name,
            //     email: payload.email,
            //     avatar: payload.picture,
            //     google_id: payload.google_id,
            // };

            const response = await axios.post(
                axios.defaults.baseURL + apis.GOOGLE_LOGIN,
                formData
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for post register
export const register = createAsyncThunk(
    'auth/register',
    async (payload, { rejectWithValue }) => {
        try {

            const requestData = {
                name: payload.name,
                email: payload.email,
                password: payload.password,
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.SIGNUP,
                requestData,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for teacher step 1 register
export const teacherRegisterStepOne = createAsyncThunk(
    'auth/teacherRegisterStepOne',
    async (payload, { rejectWithValue }) => {
        try {

            const requestData = {
                step: 1,
                education: payload.education,
                experienceYears: payload.experienceYears,
                gradeLevels: JSON.stringify(payload.gradeLevels)
            };

            const response = await axios.post(
                axios.defaults.baseURL + `teacher/professional-details`,
                requestData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${payload.accessToken}`
                    }
                }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for teacher step 2 register
export const teacherRegisterStepTwo = createAsyncThunk(
    'auth/teacherRegisterStepTwo',
    async (payload, { rejectWithValue }) => {
        console.log("payload..", payload)
        try {

            const formData = new FormData();
            formData.append("step", 2);
            payload.files.forEach((file) => {
                formData.append("files", file); // use "files[]" if backend expects array
            });

            const response = await axios.post(
                axios.defaults.baseURL + `teacher/professional-details`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${payload.accessToken}`
                    }
                }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for teacher step 3 register
export const teacherRegisterStepThree = createAsyncThunk(
    'auth/teacherRegisterStepThree',
    async (payload, { rejectWithValue }) => {
        console.log("payload..", payload)
        try {

            const formData = new FormData();
            formData.append("step", 3);
            formData.append("file", payload.file, 'recorded-video.webm');

            const response = await axios.post(
                axios.defaults.baseURL + `teacher/professional-details`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${payload.accessToken}`
                    }
                }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);



// Async thunk for Update User Details
export const updateUserDetails = createAsyncThunk(
    "auth/updateUserDetails",
    async (payload, { rejectWithValue }) => {
        // console.log('payload reducer-:-', payload);
        try {
            const formData = new FormData();
            formData.append("first_name", payload.first_name);
            formData.append("last_name", payload.last_name);
            formData.append("email", payload.email);
            formData.append("gender", payload.gender);
            formData.append("dob", payload.dob);
            if (payload.avatar instanceof File) {
                formData.append("avatar", payload.avatar);
            }


            const response = await axios.put(
                axios.defaults.baseURL + apis.UPDATE_USER, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);


// Async thunk for Get User By By Id
export const getUserById = createAsyncThunk(
    "auth/getUserById",
    async (payload, { rejectWithValue }) => {
        // console.log('payload reducer-:-', payload);
        try {

            const response = await axios.get(
                axios.defaults.baseURL + apis.GET_USER_BY_ID + payload.id, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);


// Async thunk for change password
export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async (payload, { rejectWithValue }) => {
        // console.log('change password payload', payload);
        try {

            const formData = {
                current_password: payload.currentPassword,
                new_password: payload.newPassword,
                confirm_password: payload.confirmPassword,
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.CHANGE_PASSWORD, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for fetching login data
export const fetchUserDetails = createAsyncThunk(
    'auth/fetchUserDetails',
    async (accessToken, { rejectWithValue }) => {

        try {
            const response = await axios.get(
                axios.defaults.baseURL + apis.VERIFYTOKEN, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for send verify Email data
export const verifyEmail = createAsyncThunk(
    'auth/verifyEmail',
    async (payload, { rejectWithValue }) => {

        const formData = {
            email: payload.email,
            otp: payload.otp,
        };

        try {
            const response = await axios.post(
                axios.defaults.baseURL + apis.VERIFYOTP, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);


// Async thunk for forgot password
export const forgotPassword = createAsyncThunk(
    "auth/forgotPassword",
    async (payload, { rejectWithValue }) => {
        // console.log('forgotPassword password payload', payload);
        try {

            const formData = {
                email: payload.email,
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.FORGOTPASSWORD, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for verify code
export const verifyCode = createAsyncThunk(
    "auth/verifyCode",
    async (payload, { rejectWithValue }) => {
        // console.log('verify code payload', payload);
        try {

            const formData = {
                email: payload.email,
                code: payload.code,
                used: "true"
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.VERIFY_CODE, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for reset password
export const resetPassword = createAsyncThunk(
    "auth/resetPassword",
    async (payload, { rejectWithValue }) => {
        try {
            const formData = {
                new_password: payload.new_password,
                confirm_password: payload.confirm_password,
            };

            const response = await axios.post(
                axios.defaults.baseURL + apis.RESET_PASSWORD + payload.id,
                formData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                    }
                }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { rejectWithValue }) => {

        try {
            const response = await axios.post(
                axios.defaults.baseURL + apis.LOGOUT, {}, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('accessToken')}`
                }
            }
            );

            return response;
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for register parent
export const registerParent = createAsyncThunk(
    'auth/registerParent',
    async (payload, { rejectWithValue }) => {
        console.log(payload)
        try {
            const response = await axios.post(axios.defaults.baseURL + apis.REGISTER_PARENT, payload);
            console.log(response)
            localStorage.setItem('accessToken', response.data.data.accessToken)
            return response;
        }
        catch (error) {
            console.log(error)
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for add child
export const addChild = createAsyncThunk(
    'auth/addChild',
    async (payload, { rejectWithValue }) => {
        const accessToken = localStorage.getItem('accessToken')
        try {
            const response = await axios.post(axios.defaults.baseURL + apis.ADD_CHILD, payload, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            console.log(response)
            localStorage.setItem('registrationStep', response.data.data[0].step)
            return response;
        }
        catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message);
        }
    }
);

// Async thunk for update child
export const updateChild = createAsyncThunk(
    'auth/updateChild',
    async (childrenData, { rejectWithValue }) => {
        console.log("childrenData payload", childrenData)
        const accessToken = localStorage.getItem('accessToken')

        try {
            // Format the data according to API requirements
            const formattedData = childrenData.map(child => ({
                childId: child.childId,
                learningPurpose: child.learningPurpose || "",
                topics: child.topics || [],
                hobbies: child.hobbies || [],
                other: child.other || "",
                about: child.about || ""
            }));

            const response = await axios.put(
                axios.defaults.baseURL + apis.UPDATE_CHILD,
                { children: formattedData },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )
            console.log(response)
            localStorage.setItem('registrationStep', response.data.data[0].child.profileStep)
            return response
        }
        catch (error) {
            // Handle different types of errors
            if (error.response) {
                return rejectWithValue(error.response.data || 'Update failed')
            } else if (error.request) {
                return rejectWithValue('No response from server')
            } else {
                return rejectWithValue(error.message || 'An error occurred')
            }
        }
    }
)

export const handleCheckoutSession = createAsyncThunk(
    "auth/setPlanId", 
    async (payload, { rejectWithValue }) => {
        const accessToken = localStorage.getItem('accessToken')
        console.log(payload)
        console.log(accessToken)
        try {
            const response = await axios.post(
                axios.defaults.baseURL + apis.CHECKOUT_SESSION,
                { planId: payload },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    }
                }
            )
            console.log(response)
            return response
        } catch (error) {
            return rejectWithValue(error.response ? error.response.data : error.message)
        }
    }
)


export const studentLogin = createAsyncThunk(
    "auth/studentLogin", 
    async (payload, { rejectWithValue }) => {
        try {
            console.log("Login payload:", payload); // Debug log
            
            // Ensure we're sending the email field
            const requestData = {
                identifier: payload.email,
                password: payload.password
            };

            console.log("Request data:", requestData); // Debug log

            const response = await axios.post(
                axios.defaults.baseURL + apis.STUDENT_LOGIN,
                requestData,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
            console.log("Login response:", response); // Debug log
            return response;
        } catch (error) {
            console.log("Login error:", error.response.data.message); // Debug log
            return rejectWithValue(error.response.data.message || "Login failed");
        }
    }
)


export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setGender(state, action) {
            state.genderWatched = action.payload;
        },
    },
    extraReducers: (builder) => {
        // Handling fetchLoginData thunk
        builder
            .addCase(login.pending, (state) => {
                // state.authLoading = true
            })
            .addCase(login.fulfilled, (state, action) => {
                console.log('fulfilled login-', action);
                localStorage.setItem('accessToken', action.payload.data.data.accessToken);
                localStorage.setItem('userDetails', JSON.stringify(action.payload.data.data));
                state.accessToken = action.payload.data.data?.accessToken;
                state.userDetails = action.payload.data.data;
                toast.success(action?.payload.data.message || 'Success');
                // state.authLoading = false;

            })
            .addCase(login.rejected, (state, action) => {
                // console.log('action--login-',action);
                // state.authLoading = false
                toast.error(action?.payload.message || 'Unauthenticated');
                state.error = action.payload || "Failed to fetch get login details";
            });
        // Handling fetchGoogleLoginData thunk
        builder
            .addCase(googleLogin.pending, (state) => {
                state.isLoading = true
            })
            .addCase(googleLogin.fulfilled, (state, action) => {
                console.log('fulfilled google Login-', action);
                localStorage.setItem('accessToken', action?.payload?.data?.data?.accessToken);
                localStorage.setItem('userDetails', JSON.stringify(action?.payload?.data?.data));
                state.userDetails = action?.payload?.data?.data;
                state.isLoading = false;

            })
            .addCase(googleLogin.rejected, (state, action) => {
                console.log('action-- google Login-', action);
                state.isLoading = false
                toast.error(action?.payload.message || 'Unauthenticated');
                state.error = action.payload || "Failed to fetch get google Login details";
            });
        builder
            .addCase(register.pending, (state) => {
                // state.isLoading = true
            })
            .addCase(register.fulfilled, (state, action) => {
                // console.log('fulfilled register-',action);
                // localStorage.setItem('accessToken',action.payload.data.access_token);
                // localStorage.setItem('userDetails', JSON.stringify(action.payload.data.user));
                // state.userDetails = action.payload.data.user;
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(register.rejected, (state, action) => {
                // console.log('rejected register-',action);
                state.isLoading = false
                state.error = action.payload || "Failed to fetch post register details";
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(teacherRegisterStepOne.pending, (state) => {
                // state.isLoading = true
            })
            .addCase(teacherRegisterStepOne.fulfilled, (state, action) => {
                console.log('fulfilled register-',action);
                // localStorage.setItem('accessToken',action.payload.data.access_token);
                // localStorage.setItem('userDetails', JSON.stringify(action.payload.data.user));
                // state.userDetails = action.payload.data.user;
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(teacherRegisterStepOne.rejected, (state, action) => {
                // console.log('rejected teacherRegisterStepOne-',action);
                state.isLoading = false
                state.error = action.payload || "Failed to fetch post teacherRegisterStepOne details";
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(teacherRegisterStepTwo.pending, (state) => {
                // state.isLoading = true
            })
            .addCase(teacherRegisterStepTwo.fulfilled, (state, action) => {
                // console.log('fulfilled register-',action);
                // localStorage.setItem('accessToken',action.payload.data.access_token);
                // localStorage.setItem('userDetails', JSON.stringify(action.payload.data.user));
                // state.userDetails = action.payload.data.user;
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(teacherRegisterStepTwo.rejected, (state, action) => {
                // console.log('rejected teacherRegisterStepTwo-',action);
                state.isLoading = false
                state.error = action.payload || "Failed to fetch post teacherRegisterStepTwo details";
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(teacherRegisterStepThree.pending, (state) => {
                // state.isLoading = true
            })
            .addCase(teacherRegisterStepThree.fulfilled, (state, action) => {
                // console.log('fulfilled register-',action);
                // localStorage.setItem('accessToken',action.payload.data.access_token);
                // localStorage.setItem('userDetails', JSON.stringify(action.payload.data.user));
                // state.userDetails = action.payload.data.user;
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(teacherRegisterStepThree.rejected, (state, action) => {
                // console.log('rejected teacherRegisterStepThree-',action);
                state.isLoading = false
                state.error = action.payload || "Failed to fetch post teacherRegisterStepThree details";
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(updateUserDetails.pending, (state) => {
            })
            .addCase(updateUserDetails.fulfilled, (state, action) => {
                // console.log("updateUserDetails fulfilled", action)
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(updateUserDetails.rejected, (state, action) => {
                state.error = action.payload || "Failed to update user details";
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(getUserById.pending, (state) => {
            })
            .addCase(getUserById.fulfilled, (state, action) => {
                // console.log("action", action)
                state.userDetailsById = action.payload.data;
            })
            .addCase(getUserById.rejected, (state, action) => {
                state.error = action.payload || "Failed to get user by id";
            });
        builder
            .addCase(changePassword.pending, (state) => {
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                // state.userDetails = action.payload;
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(changePassword.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
                state.error = action.payload || "Failed to fetch changePassword";
            });
        builder
            .addCase(fetchUserDetails.pending, (state) => {
                state.authLoading = true
            })
            .addCase(fetchUserDetails.fulfilled, (state, action) => {
                console.log("fetch user details fulfilled", action)
                // localStorage.getItem('accessToken',action.payload.data.accessToken)
                state.userDetails = action?.payload?.data?.data?.user;
                state.children = action?.payload?.data?.data?.children;
                state.teacherDetails = action?.payload?.data?.data?.teacherProfile;
                console.log('state.userDetails--', state.children);
                state.authLoading = false

            })
            .addCase(fetchUserDetails.rejected, (state, action) => {
                console.log("fetch user details rejected", action)
                if(action?.payload?.error == "Token has expired" || action?.payload?.message == "User not found"){
                    localStorage.removeItem('accessToken')
                    localStorage.removeItem('userDetails')
                }
                state.authLoading = false
                state.error.userData = action?.payload || "Failed to fetch user details";
            });
        builder
            .addCase(verifyEmail.pending, (state) => {
            })
            .addCase(verifyEmail.fulfilled, (state, action) => {
                // console.log("verifyEmail fulfilled", action)
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(verifyEmail.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(forgotPassword.pending, (state) => {
            })
            .addCase(forgotPassword.fulfilled, (state, action) => {
                // console.log("forgotPassword fulfilled", action)
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(verifyCode.pending, (state) => {
            })
            .addCase(verifyCode.fulfilled, (state, action) => {
                // console.log("forgotPassword fulfilled", action)
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(verifyCode.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(resetPassword.pending, (state) => {
            })
            .addCase(resetPassword.fulfilled, (state, action) => {
                // console.log("forgotPassword fulfilled", action)
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(resetPassword.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
            });
        builder
            .addCase(logout.pending, (state) => {
                state.error.logout = null;
            })
            .addCase(logout.fulfilled, (state, action) => {
                localStorage.removeItem('accessToken')
                state.userDetails = null;
            })
            .addCase(logout.rejected, (state, action) => {
                state.error.logout = action.payload || "Failed to logout";
            });
        builder
            .addCase(registerParent.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(registerParent.fulfilled, (state, action) => {
                // toast.success(action?.payload.data.message || 'Success');
                state.isLoading = false;
                state.userDetails = action?.payload?.data;
            })
            .addCase(registerParent.rejected, (state, action) => {
                // toast.error(action?.payload.message || 'Failed');
                state.isLoading = false;
                state.error = action.payload || "Failed to register parent";
            });
        builder
            .addCase(addChild.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addChild.fulfilled, (state, action) => {
                console.log("action", action)
                toast.success(action?.payload.data.message || 'Success');
                state.isLoading = false;
                state.children = action?.payload?.data?.data
            })
            .addCase(addChild.rejected, (state, action) => {
                toast.error(action?.payload.message || 'Failed');
                state.isLoading = false;
                state.error = action.payload || "Failed to add child";
            });
        builder
            .addCase(updateChild.pending, (state) => {
                state.isLoading = true
            })
            .addCase(updateChild.fulfilled, (state, action) => {
                toast.success(action?.payload.data || 'Success');
                state.isLoading = false;
                state.children = action?.payload?.data?.data
            })
            .addCase(updateChild.rejected, (state, action) => {
                toast.error(action?.payload || 'Failed');
                state.isLoading = false;
                state.error = action.payload || "Failed to update child";
            })
        builder
            .addCase(handleCheckoutSession.pending, (state) => {
                state.isLoading = true
            })
            .addCase(handleCheckoutSession.fulfilled, (state, action) => {
                state.isLoading = false
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(handleCheckoutSession.rejected, (state, action) => {
                state.isLoading = false
                toast.error(action?.payload || 'Failed');
            })
            builder
            .addCase(studentLogin.pending, (state)=>{
                state.isLoading=true
            })
            .addCase(studentLogin.fulfilled, (state, action)=>{
                state.isLoading=false
                state.userDetails=action?.payload
                toast.success(action?.payload.data.message || 'Success');
            })
            .addCase(studentLogin.rejected, (state, action)=>{
                state.isLoading=false;
                toast.error(action.payload);
            })
    },
})

export const { setGender } = authSlice.actions
export default authSlice.reducer