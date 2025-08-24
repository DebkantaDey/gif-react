import { AuthProvider } from "./context/AuthProvider";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import LandingPage from "./screens/landing";
import LoginPage from "./screens/Login";
import RegisterPage from "./screens/SignUp";
//import Dashboard from "./screens";
// import SettingsPage from "./screens/SettingsPage";
// import NotFound from "";
// import AllUIComponents from "./pages/AllUIComponents";

// import LayoutUser from "./screens/Layout/LayoutUser";
import TeacherLayout from "./screens/Layout/TeacherLayout";
import ParentLayout from "./screens/Layout/ParentLayout";
import PublicLayout from "./screens/Layout/PublicLayout";
import ProfileReview from "./screens/Teachers/pages/ProfileReview";
import { WrapperByAnima } from "./screens/Element/sections/WrapperByAnima";
// import { Profile } from "./screens/Element/pages/Profile";
import { Giftshop } from "./screens/Element/pages/GiftShop";
import { DairyTask } from "./screens/Element/pages/DairyTask";
import TeacherDashboard from "./screens/Teachers/pages/TeacherDashboard";
import Teacherlesson from "./screens/Teachers/pages/Lesson";
import TeacherProfile from "./screens/Teachers/pages/TeacherProfile";
// import Profile from "./screens/Teachers/pages/Profile";

import ParentHome from "./screens/parent/Home";
import Invoices from "./screens/parent/Invoices";
import LessonScheduling from "./screens/parent/LessonScheduling";
import LessonTracking from "./screens/parent/LessonTracking";
import GiftShop from "./screens/parent/GiftShop";
import AddChild from "./screens/parent/AddChild";
import ChildUpdate from "./screens/parent/ChildUpdate";
import StudentLogin from "./screens/StudentLogin";
import StudentDashboard from "./screens/Element/pages/StudentDashboard";
import ParentProfile from "./screens/parent/Profile";

import Payment from "./screens/parent/Payment";
import ParentRegistration from "./screens/parent/Registration";
import ProfessionalDetails from "./screens/Teachers/pages/CreateAccount";
import CreateAccount from "./screens/SignUp";
import ForgatePassword from "./screens/ForgatePassword";
import VerifyEmail from "./screens/Teachers/pages/VerifyEmail";
import SetupPassword from "./screens/SetupPassword";
import NotFound from "./screens/NotFound";
import PaymentSuccess from "./screens/parent/PaymentSuccess";

//9a9fc74115eb0d09445b2fcc7fe479c4f49250ee3869aeb8c85ab11b8aac67de
const App = () => (
  <BrowserRouter>
    <GoogleOAuthProvider clientId="1071168081701-758pvq1vbj80gt0fgngsvbni7c3sah8n.apps.googleusercontent.com">
      <AuthProvider>
        <ToastContainer />
        <Routes>
          <Route
            element={
              <PublicRoute>
                <PublicLayout />
              </PublicRoute>
            }
          >
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgotpassword" element={<ForgatePassword />} />
            <Route path="/verifyemail" element={<VerifyEmail />} />
            <Route
              path="/parent-registration"
              element={<ParentRegistration />}
            />
            <Route path="/teacher-register" element={<ProfessionalDetails />} />
            <Route path="/signup" element={<CreateAccount />} />
            <Route path="/student-login" element={<StudentLogin />} />
          </Route>
            <Route path="/setuppassword/:id" element={<SetupPassword />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/payment-success?" element={<PaymentSuccess />} />
            <Route path="/add-child" element={<AddChild />} />
            <Route path="/update-child/:step" element={<ChildUpdate />} />
          {/* Protected routes */}
          <Route
            element={
              <ProtectedRoute>
                <TeacherLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/teacher/profile-review" element={<ProfileReview />} />
            <Route path="/teacher/lesson" element={<WrapperByAnima />} />
            {/* <Route path="/profile" element={<Profile />} /> */}
            <Route path="/teacher/giftshop" element={<Giftshop />} />
            <Route path="/teacher/task" element={<DairyTask />} />
            <Route path="/teacher/teacherlesson" element={<Teacherlesson />} />
            <Route path="/teacher/profile" element={<TeacherProfile />} />
          </Route>
          <Route
            element={
              <ProtectedRoute>
                <ParentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/parent" element={<ParentHome />} />
            <Route path="/parent/invoices" element={<Invoices />} />
            <Route
              path="/parent/lesson-scheduling"
              element={<LessonScheduling />}
            />
            <Route
              path="/parent/lesson-tracking"
              element={<LessonTracking />}
            />
            <Route path="/parent/gift-shop" element={<GiftShop />} />
            <Route path="/parent/profile" element={<ParentProfile />} />
          </Route>
          <Route path="/student" element={<StudentDashboard />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </GoogleOAuthProvider>
  </BrowserRouter>
);

export default App;
