
const apis = {
    LOGIN: 'auth/login',
    SIGNUP: 'auth/register',
    LOGOUT: 'auth/logout',
    GOOGLE_LOGIN: 'auth/google',
    FORGOTPASSWORD: 'auth/forgot-password',
    VERIFYOTP: 'auth/verify-otp',
    VERIFYTOKEN: 'auth/verify-token',
    REGISTER_PARENT: 'auth/parent-register',
    ADD_CHILD: 'parent/add-child',
    UPDATE_CHILD: 'parent/update-children',
    CHECKOUT_SESSION: 'subscription/create-checkout-session',
    STUDENT_LOGIN: 'auth/child-login',
    RESET_PASSWORD: 'auth/reset-password/',
    UPDATE_TEACHER_PROFILE: '/teacher/update-teacher-profile',
    UPDATE_PARENT_PROFILE: '/parent/update-teacher-profile'
}
export default apis
