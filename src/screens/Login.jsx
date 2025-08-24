import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { AuthContext } from "../context/AuthProvider";
import {
  login,
  googleLogin,
  fetchUserDetails,
} from "../store/module/auth/authSlice";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Define Yup validation schema
const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters"),
});

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const userType = searchParams.get("userType") || "user";
  const [isLoading, setLoading] = useState(false);
  const [isGoogleLoading, setGoogleLoading] = useState(false);
  
  const [showModal, setShowModal] = useState(false);

  const { userDetails, authLoading } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  console.log("location--", location);
  console.log("searchParams--", searchParams);

  const validateUser = (user, token) => {
    if (userType === "student") {
      navigate("/student");
    } else if (userType === "parent") {
      navigate("/parent");
    } else if (userType === "teacher") {
      navigate("/teacher");
    }
  };

  // useEffect(() => {
  //   if (userDetails && isLoading === false && authLoading === false) {
  //     if (userDetails.role === "student" || userDetails.role === "parent") {
  //       navigate("/parent");
  //     } else if (userDetails.role === "teacher") {
  //       navigate("/teacher");
  //     }
  //   }
  // }, []);

  const onSubmit = (data) => {
    console.log("data", data);
    setLoading(true);
    dispatch(login(data))
      .unwrap()
      .then((res) => {
        console.log("res login:", res);
        // setLoading(false);
        const user = res.data.data;

        if (
          res.data.data.role === "student" ||
          res.data.data.role === "parent"
        ) {
          if (user?.steps?.profileStep < 5 || user?.steps == null) {
            navigate("/add-child", {
              state: {
                user: user,
                accessToken: user.accessToken,
              },
            });
          } else {
            navigate("/parent");
          }
        } else {
          if (res?.data?.data?.steps?.profileStep < 3) {
            navigate("/teacher-register", {
              state: {
                step: res.data.data.steps.profileStep,
                accessToken: res.data.data.accessToken,
              },
            });
          } else {
            navigate("/teacher", {
              state: { accessToken: res.data.data.accessToken },
            });
          }
        }
      })
      .catch((error) => {
        console.error("Failed to login:", error);
        setLoading(false);
      });
  };
  const handleSuccess = (credentialResponse) => {
    console.log("credentialResponse:", credentialResponse);
    setGoogleLoading(true);
    dispatch(
      googleLogin({
        credential: credentialResponse.credential,
        userType: userType,
      })
    )
      .unwrap()
      .then((res) => {
        console.log("response:login:- ", res);
        const accessToken = res?.data?.data?.accessToken;
        localStorage.setItem("accessToken", accessToken);
        dispatch(fetchUserDetails(accessToken))
          .unwrap()
          .then((fetchRes) => {
            localStorage.setItem(
              "userDetails",
              JSON.stringify(fetchRes?.data?.data?.user)
            );
            console.log("fetchRes:login:- ", fetchRes);
            const user = fetchRes?.data?.data?.user;

            if (user?.role === "student" || user?.role === "parent") {
              if (user?.steps?.profileStep < 5 || user?.steps == null) {
                navigate("/add-child", {
                  state: {
                    user: user,
                    accessToken: accessToken,
                  },
                });
              } else {
                navigate(window.location.href = "/parent");
              }
            } else if (user?.role === "teacher") {
              if (user?.steps?.profileStep < 3 || user?.steps == null) {
                navigate("/teacher-register", {
                  state: {
                    step: user?.steps?.profileStep,
                    accessToken: accessToken,
                  },
                });
              } else {
                // navigate(window.location.href = "/teacher");
                window.location.reload();
              }
            }
          })
          .catch((err) => {
            console.log("error:", err);
            setGoogleLoading(false);
          });
        setGoogleLoading(false);
        // navigate("/teacher-register", {
        //   state: { accessToken: res.data.data.accessToken },
        // });
      })
      .catch((error) => {
        console.log("error:", error);
        setGoogleLoading(false);
      });
  };

  const handleError = (error) => {
    console.error("Google Login Failed", error);
  };

  const handleSignup = () => {
    if (userType === "parent") {
      navigate("/parent-registration", {
        state: { userType: userType },
      });
    } else if (userType === "teacher") {
      navigate("/signup", {
        state: { userType: userType },
      });
    } else {
      setShowModal(true);
    }
  };

  useEffect(() => {
    if (userType !== "teacher" && userType !== "parent") {
      setShowModal(true);
    }
  }, [userType]);

  return (
    <div className="flex min-h-screen">
      {/* Left side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-[#FAF9F8] px-4 md:px-40">
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-900">
          ברוך הבא ל-GIF
        </h1>
        <p className="text-center text-gray-600 mb-6">
          {userType === "teacher"
            ? "הירשמו בקלות ובמהירות, והפכו למורים ב-GIF עוד היום!"
            : userType === "parent"
            ? "הירשמו בקלות ובמהירות, והפכו להורים ב-GIF עוד היום!"
            : "הירשמו בקלות ובמהירות, והפכו לתלמידים ב-GIF עוד היום!"}
        </p>
        <div className="w-full max-w-md">
          <input
            type="text"
            name="email"
            placeholder="הזן את שם המשתמש או כתובת הדוא״ל שלך"
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-full text-right"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <input
            type="password"
            name="password"
            placeholder="הזן את הסיסמה שלך"
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-full text-right"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}

          <button
            onClick={handleSubmit(onSubmit)}
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold mb-4 hover:bg-blue-700 transition"
            type="submit"
          >
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              </div>
            ) : (
              "התחבר"
            )}
          </button>

          <div className="flex justify-between w-full text-sm mb-6">
            <Link
              to="/forgotpassword"
              className="text-gray-600 hover:underline"
            >
              שכחתי סיסמה
            </Link>
            <label className="flex items-center gap-1 text-gray-600">
              <input type="checkbox" className="ml-1" name="rememberMe" />
              זכור אותי
            </label>
          </div>

          <div className="flex items-center justify-center gap-2">
            {/* <button className=" gap-2 border rounded-full px-6 py-2 shadow hover:bg-gray-100 transition">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
              </button> */}
            <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
            {isGoogleLoading && (
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              </div>
            )}

            <p className="cursor-pointer" onClick={() => handleSignup()}>
              צור חשבון{" "}
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="w-1/2 bg-yellow-50 hidden md:flex items-center justify-center relative">
        <div className="relative z-10 flex items-center justify-center">
          <img
            src="/login.svg" // Replace with your actual image
            alt="Welcome"
            className="rounded-full object-cover w-1/2"
          />
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-28 h-1 rounded-full bg-red-400" />
      </div>

      {/* User Type Selection Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96">
            <h2 className="text-xl font-bold mb-4 text-center">בחר סוג משתמש</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  setShowModal(false);
                  navigate("/login?userType=parent");
                }}
                className="w-full bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700"
              >
                הורה
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  navigate("/login?userType=teacher");
                }}
                className="w-full bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700"
              >
                מורה
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
