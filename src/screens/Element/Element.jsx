import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./pages/Home";
import { WrapperByAnima } from "./sections/WrapperByAnima";
// import { Profile } from "./pages/Profile";
import { Giftshop } from "./pages/GiftShop";
import { DairyTask } from "./pages/DairyTask";
import TeacherDashboard from "../Teachers/pages/TeacherDashboard";
import GiftShop from "../parent/GiftShop";
import LessonTracking from "../parent/LessonTracking";
import Teacherlesson from "../Teachers/pages/Lesson";
import ParentHome from "../parent/Home";
import Payment from "../parent/Payment";
import ForgatePassword from "../ForgatePassword";
import VerifyEmail from "../Teachers/pages/VerifyEmail";
import SetupPassword from "../SetupPassword";
import Invoices from "../parent/Invoices";
import LessonScheduling from "../parent/LessonScheduling";
import ParentRegistration from "../parent/Registration";
import TeacherLayout from "../../TeacherLayout";
import ParentLayout from "../../ParentLayout";
import Landing from "../landing";
import LoginPage from "../Login";
import ProfessionalDetails from "../Teachers/pages/CreateAccount";
import ProfileReview from "../Teachers/pages/ProfileReview";

import CreateAccount from "../SignUp";

// Pages

function Element() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Landing />,
    },

    {
      path:"/student",
      element:<Home />,
    },
    
    {
      path: "/",
      element: <TeacherLayout />,
      children: [
        {
          path: "/teacher/profile-review",
          element: <ProfileReview />,
        },
       
        {
          path: "/teacher/lesson",
          element: <WrapperByAnima />,
        },
        {
          path: "/teacher/giftshop",
          element: <Giftshop />,
        },
        {
          path: "/teacher/task",
          element: <DairyTask />,
        },
        {
          path: "/teacher",
          element: <TeacherDashboard />,
        },
        {
          path: "/teacher/teacherlesson",
          element: <Teacherlesson />,
        },
      ],
    },
    {
      path: "/",
      element: <ParentLayout />,
      children: [
        {
          path: "/parent",
          element: <ParentHome />,
        },
        {
          path: "/parent/invoices",
          element: <Invoices />,
        },
        {
          path: "/parent/lesson-scheduling",
          element: <LessonScheduling />,
        },
        {
          path: "/parent/lesson-tracking",
          element: <LessonTracking />,
        },
        {
          path: "/parent/gift-shop",
          element: <GiftShop />,
        },
      ],
    },
   
    {
      path: "/payment",
      element: <Payment />,
    },
    {
      path: "/parent-registration",
      element: <ParentRegistration />,
    },
    {
      path: "/teacher-register",
      element: <ProfessionalDetails />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/signup",
      element: <CreateAccount />,
    },
    {
      path: "/forgotpassword",
      element: <ForgatePassword />,
    },
    {
      path: "/verifyemail",
      element: <VerifyEmail />,
    },
    {
      path: "/setuppassword/:id",
      element: <SetupPassword />,
    }
  ]);
  return (
    // <Router>

    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/lesson" element={<WrapperByAnima />} />
    //     <Route path="/profile" element={<Profile />} />
    //     <Route path="/Giftshop" element={<Giftshop />} />
    //     <Route path="/task" element={<DairyTask />} />
    //     <Route path="/teacher" element={<TeacherDashboard />} />
    //     <Route path="/teacher/teacherlesson" element={<Teacherlesson />} />
    //     <Route path="/parent/gift-shop" element={<GiftShop />} />
    //     <Route path="/lesson-tracking" element={<LessonTracking />} />
    //     <Route path="/incomes" element={<Incomes />} />
    //     <Route path="/teacherprofile" element={<TeacherProfile />} />
    //     <Route path="/login" element={<LoginPage />} />
    //     <Route path="/parent-home" element={<ParentHome/>}/>
    //     <Route path="/payment" element={<Payment/>}/>
    //     <Route path="/signup" element={<CreateAccount />} />
    //     <Route path="/forgatepassword" element={<ForgatePassword />} />
    //     <Route path="/verifyemail" element={<VerifyEmail />} />
    //     <Route path="/setuppassword" element={<SetupPassword />} />
    //     <Route path="/ProfessionalDetails" element={<ProfessionalDetails />} />
    //     <Route path="/uploadcertificates" element={<UploadCertificates />} />
    //     <Route path="/introvideo" element={<IntroVideoUpload />} />
    //     <Route path="/introvideostep" element={<IntroVideoStep />} />
    //     <Route path="/profilereview" element={<ProfileReview />} />
    //     <Route path="/parent/invoices" element={<Invoices/>}/>

    //     <Route path="/parent/lesson-scheduling" element={<LessonScheduling/>}/>
    //     <Route path="/parent/lesson-scheduling2" element={<LessonScheduling2/>}/>
    //     <Route path="/parent-registration" element={<ParentRegistration/>}/>
    //     <Route path="/kid-details1" element={<KidDetails1/>}/>
    //     <Route path="/kid-details2" element={<KidDetails2/>}/>
    //     <Route path="/kid-details3" element={<KidDetails3/>}/>
    //     <Route path="/kid-details4" element={<KidDetails4/>}/>
    //     <Route path="/kid-details5" element={<KidDetails5/>}/>
    //     {/* <Route path="/schedulepopup" element={<SchedulePopup/>}/> */}

    //   </Routes>
    // </Router>

    <RouterProvider router={router} />
  );
}

export default Element;
