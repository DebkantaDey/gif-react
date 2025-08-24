import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { useLocation } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { AuthContext } from "../../context/AuthProvider";
import { Calendar, Eye } from "lucide-react";
import KidDetails from "./AddChild";
import { useDispatch } from "react-redux";
import { registerParent, googleLogin, fetchUserDetails} from "../../store/module/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Define validation schema
const schema = yup.object().shape({
  name: yup
    .string()
    .required("שם מלא הוא שדה חובה")
    .min(2, "שם חייב להכיל לפחות 2 תווים")
    .matches(/^[\u0590-\u05FF\s]+$/, "שם חייב להכיל רק אותיות בעברית"),
  email: yup
    .string()
    .required("כתובת אימייל היא שדה חובה")
    .email("כתובת אימייל לא תקינה"),
  dob: yup
    .date()
    .required("תאריך לידה הוא שדה חובה")
    .max(new Date(), "תאריך לידה לא יכול להיות בעתיד")
    .min(new Date(1900, 0, 1), "תאריך לידה חייב להיות אחרי 1900"),
  password: yup
    .string()
    .required("סיסמה היא שדה חובה")
    .min(8, "סיסמה חייבת להכיל לפחות 8 תווים")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      "סיסמה חייבת להכיל אות גדולה, אות קטנה, מספר ותו מיוחד"
    ),
  confirmPassword: yup
    .string()
    .required("אימות סיסמה הוא שדה חובה")
    .oneOf([yup.ref("password")], "הסיסמאות אינן תואמות"),
});

export default function ParentRegistration() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const location = useLocation();
  const { userDetails, authLoading } = useContext(AuthContext);
  const { user, accessToken } = location.state || {};

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
     defaultValues: {
    name: user?.name || userDetails?.name || "",
    email: user?.email || userDetails?.email || "",
    dob: user?.dob || userDetails?.dob || "",
  },
  });

  useEffect(() => {
    const registrationStep = localStorage.getItem("registrationStep");
    if (registrationStep) {
      switch (registrationStep) {
        case "1":
          navigate("/add-child");
          break;
        case "2":
          navigate("/update-child/2");
          break;
        case "3":
          navigate("/update-child/3");
          break;
        case "4":
          navigate("/update-child/4");
          break;
        case "5":
          navigate("/update-child/5");
          break;
        case "6":
          navigate("/update-child/6");
          break;
        case "7":
          navigate("/update-child/7");
          break;
        case "8":
          navigate("/update-child/8");
          break;
        default:
          break;
      }
    }
  }, [navigate]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await dispatch(registerParent(data)).unwrap().then((res) => {
        localStorage.setItem('accessToken', res?.data?.data?.accessToken);
        dispatch(fetchUserDetails(res?.data?.data?.accessToken)).then((fetchRes) => {
          localStorage.setItem('userDetails', JSON.stringify(fetchRes?.data?.data?.user));
          navigate("/add-child", {state: {user: fetchRes?.data?.data?.user, accessToken: res?.data?.data?.accessToken}});
        })
      })
      // console.log("response:", response);
      // toast.success("הרשמה בוצעה בהצלחה");
      // navigate("/add-child");
    } catch (error) {
      console.log("error:", error);
      toast.error(error?.message || "הרשמה נכשלה");
    } finally {
      setIsLoading(false);
    }
  };

     const handleSuccess = (credentialResponse) => {
        console.log("credentialResponse:", credentialResponse);
        setGoogleLoading(true);
        dispatch(googleLogin(credentialResponse.credential))
        .unwrap()
        .then((res) => {
          console.log("response:", res);
          setGoogleLoading(false);
          navigate("/teacher-register", { state: { email: res.data.data.email } });
        })
        .catch((error) => {
          console.log("error:", error);
          setGoogleLoading(false);
        });
    };
  
      const handleError = (error) => {
      console.error("Google Login Failed", error);
    };

  return (
    <>
      <div className="flex w-full min-h-screen">
        {/* Left Section - Form */}
        <div className="w-1/2 bg-[#f5f7ff] flex flex-col justify-center items-center px-16">
          <div className="w-full max-w-md">
            <div className="flex flex-row-reverse justify-between mb-4 text-sm text-gray-600 w-full">
              {/* <div
                className="flex items-center justify-end gap-2 border-b-2 border-black pb-4 w-[50%] gap-5"
              >
                <span className="font-bold text-black [direction:rtl]">פרטי הורה</span>
                <span className="text-white flex justify-center items-center rounded-full w-5 h-5 bg-blue-500">
                1
              </span>
              </div> */}
            </div>
            <h2 className="text-2xl font-bold text-right mb-2">רישום הורים</h2>
            <p className="text-right text-sm text-gray-500 mb-6">
              קודם כל קצת פרטים עליכם
            </p>
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label htmlFor="name" className="text-right w-full block">
                  שם מלא
                </label>
                <input
                  type="text"
                  {...register("name")}
                  placeholder="שם מלא"
                  className={`w-full px-4 py-3 rounded-full border ${errors.name ? 'border-red-500' : 'border-gray-300'} [direction:rtl]`}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1 text-right">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="text-right w-full block">
                  כתובת אימייל
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="example@gmail.com"
                  className={`w-full px-4 py-3 rounded-full border ${errors.email ? 'border-red-500' : 'border-gray-300'} [direction:rtl]`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 text-right">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="dob" className="text-right w-full block">
                  תאריך לידה
                </label>
                <div className="relative [direction:ltr]">
                  <input
                    type="date"
                    {...register("dob")}
                    className={`w-full px-4 py-3 rounded-full border ${errors.dob ? 'border-red-500' : 'border-gray-300'} pr-10 [direction:rtl]`}
                  />
                </div>
                {errors.dob && (
                  <p className="text-red-500 text-sm mt-1 text-right">
                    {errors.dob.message}
                  </p>
                )}
              </div>

              <div className="flex space-x-2">
                <div className="relative w-1/2">
                  <label htmlFor="password" className="text-right w-full block">
                    סיסמא
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="סיסמא"
                    className={`w-full px-4 py-3 rounded-full border ${errors.password ? 'border-red-500' : 'border-gray-300'} pr-10 [direction:rtl]`}
                  />
                  <span
                    className="absolute inset-y-0 left-3 flex items-center text-gray-400 top-6 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <Eye />
                  </span>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1 text-right">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="relative w-1/2">
                  <label htmlFor="confirmPassword" className="text-right w-full block">
                    אימות סיסמא
                  </label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    {...register("confirmPassword")}
                    placeholder="אימות סיסמא"
                    className={`w-full px-4 py-3 rounded-full border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} pr-10 [direction:rtl]`}
                  />
                  <span
                    className="absolute inset-y-0 left-3 flex items-center text-gray-400 top-6 cursor-pointer"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Eye />
                  </span>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1 text-right">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#395BFF] text-white py-3 rounded-full font-bold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  </div>
                ) : (
                  "המשך"
                )}
              </button>

              <div className="flex justify-center mt-4">
                {/* <div className="bg-white shadow-md p-2 rounded-full cursor-pointer">
                  <img
                    src="/parent/google.png"
                    alt="Google"
                    className="h-6 w-6"
                  />
                </div> */}
                {!user && !userDetails &&
                
                <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                />
              }
              </div>
            </form>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="w-1/2 h-full bg-[url('/parent/form-bg1.svg')] bg-cover bg-center">
          <img src="/parent/form-bg1.svg" alt="" className="w-full h-screen" />
        </div>
      </div>
    </>
  );
}
