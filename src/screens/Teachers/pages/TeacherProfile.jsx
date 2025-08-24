import { Edit3Icon, Share2Icon, StarIcon, LogOut, Loader } from "lucide-react";
import { useContext } from "react";
import React, { useState, useEffect, useRef } from "react";
import { Avatar } from "../../../components/ui/avatar";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Textarea } from "../../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Separator } from "../../../components/ui/separator";
import { AuthContext } from "../../../context/AuthProvider";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "../../../components/ui/pagination";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../store/module/auth/authSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import defaultProfileImg from '../../../../public/Profile.svg';

const TeacherProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingLogout, setIsLoadingLogout] = useState(false);
  const { userDetails, teacherDetails } = useSelector((state) => state.auth);

  // Add these state variables and refs
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunks = useRef([]);
  const [videoURL, setVideoURL] = useState(null);
  const [recording, setRecording] = useState(false);
  const [stream, setStream] = useState(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const accessToken = localStorage.getItem('accessToken');

  const fileInputRef = useRef(null);
  const profileImgRef = useRef(null);
  const [showEditIcon, setShowEditIcon] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create object URL for immediate preview
      const objectUrl = URL.createObjectURL(file);
      profileImgRef.current.src = objectUrl;
      
      // Set both the file and preview URL in formData
      setFormData(prev => ({
        ...prev,
        profileImg: file,
        profileImgPreview: objectUrl // Add this for preview purposes
      }));

      // Clean up object URL when component unmounts
      return () => URL.revokeObjectURL(objectUrl);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const [formData, setFormData] = useState({
    name: userDetails?.name || "",
    phone: userDetails?.phone || "",
    about: teacherDetails?.about || "",
    timezone: teacherDetails?.timezone || "",
    certificates: teacherDetails?.certificates || [],
    introVideoUrl: teacherDetails?.introVideoUrl || "",
    education: teacherDetails?.education || "",
    experienceYears: String(teacherDetails?.experienceYears) || "",
    gradeLevels: teacherDetails?.gradeLevels || [],
    profileImg: userDetails?.profileImage || defaultProfileImg,
    profileImgPreview: userDetails?.profileImage || defaultProfileImg,
  });

  // Add formData validation hook and validation state
  const validateForm = () => {
    const errors = {};
    if (!formData.name) errors.name = "שם מלא נדרש";
    if (!formData.phone) errors.phone = "מספר טלפון נדרש";
    if (!formData.timezone) errors.timezone = "מזמן נדרש";
    if (!formData.about) errors.about = "נדרש מידע על עצמך";
    if (!formData.certificates) errors.certificates = "נדרשות תעודות";
    if (!formData.education) errors.education = "נדרשת השכלה";
    if (!formData.experienceYears) errors.experienceYears = "נדרש ניסיון";
    if (formData.gradeLevels.length === 0)
      errors.gradeLevels = "נדרשת לפחות כיתה אחת";
    if (!formData.introVideoUrl) errors.introVideoUrl = "נדרש סרטון היכרות";
    return errors;
  };

  // Add form errors state
  const [formErrors, setFormErrors] = useState({});

  const timezones = [
    { value: "Asia/Jerusalem", label: "אזור זמן ישראל" },
    { value: "Europe/Berlin", label: "אזור ברלין" },
    { value: "Europe/London", label: "אזור לונדון" },
    { value: "Europe/Moscow", label: "אזור מוסקו" },
    { value: "Europe/Paris", label: "אזור פריס" },
    { value: "Europe/Rome", label: "אזור רומא" },
    { value: "Europe/Vienna", label: "אזור ויאנה" },
    { value: "Europe/Warsaw", label: "אזור ורספו" },
    { value: "Europe/Warsaw", label: "אזור ורספו" },
  ];  

  const educationOptions = [
    { value: "BBA", label: "BBA" },
    { value: "B-tech", label: "B-tech" },
    { value: "BCOM", label: "BCOM" },
    { value: "BA", label: "BA" },
    { value: "MCOM", label: "MCOM" },
    { value: "M-tech", label: "M-tech" },
    { value: "MBA", label: "MBA" },
    { value: "MA", label: "MA" },
    { value: "PHD", label: "PHD" },
  ];

  // Update the grade levels array
  const gradeOptions = [
    { value: "6th", label: "כיתה ו׳ (6th)" },
    { value: "7th", label: "כיתה ז׳ (7th)" },
    { value: "8th", label: "כיתה ח׳ (8th)" },
    { value: "9th", label: "כיתה ט׳ (9th)" },
    { value: "10th", label: "כיתה י׳ (10th)" },
  ];

  const handleLogout = async () => {
    try {
      setIsLoadingLogout(true);
      await dispatch(logout()).unwrap();
    } catch (error) {
      setIsLoadingLogout(false);
      // Ignore error, proceed to clear local storage and redirect
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userDetails");
      navigate("/");
      setIsLoadingLogout(false);
    }
  };

  // Update the handleProfileUpdate function
const handleProfileUpdate = async () => {
  const errors = validateForm();
  setFormErrors(errors);

  if (Object.keys(errors).length > 0) {
    return;
  }

  try {
    setIsLoading(true);
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      navigate("/login");
      return;
    }

    const formDataToSend = new FormData();

    // Add basic text fields
    formDataToSend.append("name", formData.name);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("about", formData.about);
    formDataToSend.append("timezone", formData.timezone);
    formDataToSend.append("education", formData.education);
    formDataToSend.append("experienceYears", formData.experienceYears);
    formDataToSend.append("gradeLevels", JSON.stringify(formData.gradeLevels));

    // Handle certificates (multiple files) - only append if they are actual File objects
    if (formData.certificates && formData.certificates.length > 0) {
      formData.certificates.forEach((certificate) => {
        if (certificate instanceof File) {
          formDataToSend.append("files", certificate);
        }
      });
    }

    // Handle intro video file - only append if it's a Blob/File
    if (formData.introVideoUrl instanceof Blob || formData.introVideoUrl instanceof File) {
      formDataToSend.append("file", formData.introVideoUrl);
    }

    // Handle profile image - only append if it's a File
    if (formData.profileImg instanceof File) {
      formDataToSend.append("profileImage", formData.profileImg);
    }

    const response = await axios.put(
      "/teacher/update-teacher-details",
      formDataToSend,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.data.status === "success") {
      alert("Profile updated successfully!");
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    alert("Failed to update profile. Please try again.");
  } finally {
    setIsLoading(false);
  }
};

  // Navigation items data
  const navItems = [
    { name: "בית", icon: null, active: true },
    { name: "השיעור שלי", icon: "/layer-1-6.svg" },
    { name: "הכנסות", icon: "/layer-1-1.svg" },
    { name: "הפרופיל שלי", icon: "/layer-1-7.svg" },
    { name: "תמיכה", icon: "/layer-1-5.svg" },
  ];

  const reviews = [
    {
      id: 1,
      name: "יעל בן ארי",
      date: "14 במרץ 2021",
      text: " מורה שמשקיע, רואה כל תלמיד באמת, נותן יחס אישי וחם ויודע גם להציב גבולות כשצריך.\nהתקדמות הלימודית הייתה ברורה, אבל מה שהכי ריגש אותנו זה הביטחון העצמי שהבן שלנו פיתח בזכות התמיכה והעידוד שקיבל.\nמורה עם לב גדול, גישה מקצועית, וסבלנות אינסופית. תודה על כל מה שאת/ה עושה – זו שליחות אמיתית!",
      ratings: {
        availability: "5/5",
        knowledge: "5/5",
        professionalism: "5/5",
      },
    },
    {
      id: 2,
      name: "יעל בן ארי",
      date: "14 במרץ 2021",
      text: " מורה שמשקיע, רואה כל תלמיד באמת, נותן יחס אישי וחם ויודע גם להציב גבולות כשצריך.\nהתקדמות הלימודית הייתה ברורה, אבל מה שהכי ריגש אותנו זה הביטחון העצמי שהבן שלנו פיתח בזכות התמיכה והעידוד שקיבל.\nמורה עם לב גדול, גישה מקצועית, וסבלנות אינסופית. תודה על כל מה שאת/ה עושה – זו שליחות אמיתית!",
      ratings: {
        availability: "5/5",
        knowledge: "5/5",
        professionalism: "5/5",
      },
    },
    {
      id: 3,
      name: "יעל בן ארי",
      date: "14 במרץ 2021",
      text: " מורה שמשקיע, רואה כל תלמיד באמת, נותן יחס אישי וחם ויודע גם להציב גבולות כשצריך.\nהתקדמות הלימודית הייתה ברורה, אבל מה שהכי ריגש אותנו זה הביטחון העצמי שהבן שלנו פיתח בזכות התמיכה והעידוד שקיבל.\nמורה עם לב גדול, גישה מקצועית, וסבלנות אינסופית. תודה על כל מה שאת/ה עושה – זו שליחות אמיתית!",
      ratings: {
        availability: "5/5",
        knowledge: "5/5",
        professionalism: "5/5",
      },
    },
  ];

  // Profile tabs data
  const [profileTabs, setProfileTabs] = useState([
    { name: "ביקורות", icon: "/Group 1597885068.png", active: false },
    { name: "פרטי בנק", icon: "/Group 1597885067.png", active: false },
    { name: "עדכן סרטון מבוא", icon: "/Group 1597885066.png", active: true },
  ]);

  const handleTabClick = (index) => {
    const updatedTabs = profileTabs.map((tab, i) => {
      if (i === index) {
        return { ...tab, active: true };
      }
      return { ...tab, active: false };
    });
    setProfileTabs(updatedTabs);
  };

  // Add these functions
  const createMirroredStream = (stream) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const video = document.createElement("video");
    video.srcObject = stream;

    canvas.width = 1280;
    canvas.height = 720;

    video.play();

    const outputStream = canvas.captureStream();
    const audioTrack = stream.getAudioTracks()[0];
    if (audioTrack) {
      outputStream.addTrack(audioTrack);
    }

    setInterval(() => {
      ctx.save();
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.restore();
    }, 1000 / 30);

    return outputStream;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: true,
      });

      setStream(stream);
      videoRef.current.srcObject = stream;

      const recordingStream = createMirroredStream(stream);

      const mediaRecorder = new MediaRecorder(recordingStream);
      mediaRecorderRef.current = mediaRecorder;
      recordedChunks.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunks.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setVideoURL(url);
        setFormData((prev) => ({ ...prev, introVideoUrl: blob }));
        setRecording(false);
        setStream(null);
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Failed to start video recording:", err);
    }
  };

  const stopRecording = () => {
    const mediaRecorder = mediaRecorderRef.current;
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setRecording(false);
    setStream(null);
  };

  // Add this component inside TeacherProfile
  const VideoRecordingModal = () => {
    return (
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center ${
          showVideoModal ? "" : "hidden"
        }`}
      >
        <div className="bg-white rounded-lg w-[800px] max-w-[90%] overflow-hidden">
          <div className="flex justify-between items-center p-4 border-b">
            <button
              onClick={() => setShowVideoModal(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <h2 className="text-xl font-bold text-right">הקלט את עצמך</h2>
            <div className="w-6"></div>
          </div>

          <p className="text-center py-2 px-4">
            אתה יכול להקליט וידאו עד 60 שניות
          </p>

          <div className="p-4 flex flex-col items-center">
            <div className="relative w-[640px] h-[360px] bg-gray-100 rounded-lg overflow-hidden mb-4">
              {!recording && !videoURL && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-gray-500 text-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-16 w-16 mx-auto mb-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>
                    <p>Click 'Start Recording' to begin</p>
                  </div>
                </div>
              )}

              {recording && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Recording
                </div>
              )}

              {videoURL ? (
                <video
                  src={videoURL}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                  style={{ transform: "scaleX(-1)" }}
                />
              )}
            </div>

            <div className="text-center space-y-4">
              {!videoURL ? (
                <button
                  onClick={recording ? stopRecording : startRecording}
                  className={`px-8 py-2 rounded-full font-medium transition-colors ${
                    recording
                      ? "bg-gray-600 hover:bg-gray-700 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                  }`}
                >
                  {recording ? "Stop Recording" : "Start Recording"}
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() => {
                        setVideoURL(null);
                        setFormData((prev) => ({
                          ...prev,
                          introVideoUrl: null,
                        }));
                        setStream(null);
                      }}
                      className="px-8 py-2 rounded-full font-medium bg-gray-200 hover:bg-gray-300"
                    >
                      Record Again
                    </button>
                    <button
                      onClick={() => setShowVideoModal(false)}
                      className="px-8 py-2 rounded-full font-medium bg-green-500 hover:bg-green-600 text-white"
                    >
                      Use This Recording
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Add this useEffect hook
  useEffect(() => {
    if (recording && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [recording, stream]);

  return (
    <div className="relative w-full bg-[#f6f7ff]">
      {/* Main content area */}
      <div className="absolute w-full h-[225px] left-0">
        <div className="absolute w-full h-[206px] top-[9px] left-0">
          <div className="h-[206px]">
            <div className="relative w-full h-[206px] bg-[#fadb391a]">
              <img
                className="absolute w-full h-[206px] top-0 left-0"
                alt="Mask group"
                src="/mask-group.png"
              />
            </div>
          </div>
        </div>

        <div className="inline-flex flex-col items-start gap-4 absolute top-[41px] w-full">
          <Card className="flex flex-col items-start gap-6 p-5 relative bg-white rounded-[20px_20px_0px_0px] border-none w-[95%] mx-auto">
            <CardContent className="flex flex-col items-end gap-4 p-2.5 relative self-stretch w-full">
              <div className="flex flex-col items-start gap-7 relative self-stretch w-full">
                {/* Profile header with actions */}
                <div className="md:flex items-center justify-between relative self-stretch w-full">
                  <div className="flex w-full md:w-[587.5px] items-center gap-4 relative">
                    <Button className="flex w-[168px] items-center justify-center gap-2.5 p-2.5 relative bg-[#4659f7] rounded-[50px] text-white">
                      <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                        שתף פרופיל
                      </div>
                      <Share2Icon className="w-6 h-6" />
                    </Button>

                    <Button
                      variant="outline"
                      className="flex w-[168px] items-center justify-center gap-2.5 p-2.5 relative rounded-[50px] border border-solid border-[#4659f7] text-[#4659f7]"
                    >
                      <Edit3Icon className="w-6 h-6" />
                      <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                        ערוך זמינות
                      </div>
                    </Button>
                  </div>

                  <div className="flex items-end justify-end gap-4 relative mt-5">
                    <div className="inline-flex flex-col items-center justify-center gap-2.5 px-0 py-2.5 relative">
                      <div className="inline-flex items-center gap-2.5 relative">
                        <img
                          className="relative w-[30px] h-[30px]"
                          alt="Material symbols"
                          src="/material-symbols-verified-rounded.svg"
                        />
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-black text-[32px] text-left tracking-[-0.28px] leading-9 whitespace-nowrap [direction:rtl]">
                          {formData.name || "שם המורה"}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 relative self-stretch w-full">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className="w-6 h-6 text-yellow-400 fill-yellow-400"
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                      />
                      <Avatar
                        onMouseEnter={() => setShowEditIcon(true)}
                        onMouseLeave={() => setShowEditIcon(false)}
                        onClick={handleImageClick}
                        className="w-[95px] h-[95px] rounded-[15555px] relative"
                      >
                        <img
                          ref={profileImgRef}
                          src={formData.profileImgPreview}
                          alt="Profile"
                          style={{ opacity: showEditIcon ? 0.5 : 1 }}
                        />
                        {showEditIcon && (
                          <div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                            onClick={handleImageClick}
                          >
                            <Edit3Icon size={24} />
                          </div>
                        )}
                      </Avatar>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 relative self-stretch w-full">
                  {/* Profile tabs */}
                  <div className="flex items-center justify-end gap-1 px-0 py-3 relative self-stretch w-full">
                    <Tabs
                      defaultValue="account"
                      className="w-full flex justify-end"
                    >
                      <TabsList className="bg-transparent gap-1">
                        {profileTabs.map((tab, index) => (
                          <TabsTrigger
                            key={index}
                            value={index === 0 ? "account" : `tab-${index}`}
                            className={`flex flex-col w-[200px] items-center justify-center gap-2.5 px-6 py-3 relative 
                              ${
                                tab.active
                                  ? "bg-[#4659f7] text-white"
                                  : "bg-white border border-solid border-[#4659f7]"
                              } 
                              rounded-[100px]`}
                            onClick={() => handleTabClick(index)}
                          >
                            <div className="inline-flex items-center gap-2 relative">
                              <div
                                className={`relative w-fit [font-family:'Inter',Helvetica] font-normal text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl] ${
                                  tab.active ? "text-white" : "text-[#1d1d1d]"
                                }`}
                              >
                                {tab.name}
                              </div>
                              <img
                                src={tab.icon}
                                alt=""
                                className={`w-6 h-6 ${
                                  tab.active ? "brightness-0 invert" : ""
                                }`}
                              />
                            </div>
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>
                </div>
              </div>

              {/* Form fields */}
              {profileTabs[2].active && (
                <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto p-6">
                  {/* Form Grid Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name and Phone Number Row */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        שם מלא
                      </label>
                      <Input
                        placeholder="שם מלא"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`text-right ${
                          formErrors.name
                            ? "border-red-500"
                            : "border-[#e1e1e1]"
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.name}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        מספר טלפון
                      </label>
                      <Input
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className={`text-right ${
                          formErrors.phone
                            ? "border-red-500"
                            : "border-[#e1e1e1]"
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                    {/* Education and Experience Years Row */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        השכלה
                      </label>
                      <Select
                        defaultValue={formData.education}
                        onValueChange={(value) =>
                          setFormData((prev) => ({ ...prev, education: value }))
                        }
                      >
                        <SelectTrigger
                          className={`text-right ${
                            formErrors.education
                              ? "border-red-500"
                              : "border-[#e1e1e1]"
                          }`}
                        >
                          <SelectValue placeholder="בחר השכלה" />
                        </SelectTrigger>
                        <SelectContent>
                          {educationOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.education && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.education}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        שנות ניסיון
                      </label>
                      <Select
                        defaultValue={formData.experienceYears}
                        onValueChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            experienceYears: value,
                          }))
                        }
                      >
                        <SelectTrigger
                          className={`text-right ${
                            formErrors.experienceYears
                              ? "border-red-500"
                              : "border-[#e1e1e1]"
                          }`}
                        >
                          <SelectValue placeholder="בחר שנות ניסיון" />
                        </SelectTrigger>
                        <SelectContent>
                          {[...Array(30)].map((_, i) => (
                            <SelectItem key={i + 1} value={String(i + 1)}>
                              {i + 1}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.experienceYears && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.experienceYears}
                        </p>
                      )}
                    </div>
                    
                    {/* Certificates and Video Upload Row */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        תעודות והסמכות
                      </label>
                      <div
                        className={`flex flex-col gap-2 p-4 rounded-lg border ${
                          formErrors.certificates
                            ? "border-red-500"
                            : "border-[#e1e1e1]"
                        } bg-white`}
                      >
                        <div className="flex items-center justify-end gap-2">
                          <input
                            type="file"
                            id="certificate-upload"
                            className="hidden"
                            multiple
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => {
                              const files = Array.from(e.target.files);
                              setFormData({ ...formData, certificates: files });
                            }}
                          />
                          <label
                            htmlFor="certificate-upload"
                            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full bg-[#4659f7] text-white hover:bg-[#3848d9]"
                          >
                            <span>העלה קבצים</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                              />
                            </svg>
                          </label>
                          <span className="text-[#9d9999] text-sm">
                            (PDF, JPG, PNG)
                          </span>
                        </div>

                        {/* File previews */}
                        {formData.certificates &&
                          formData.certificates.length > 0 && (
                            <div className="flex flex-col gap-2 mt-2">
                              {formData?.certificates?.map((file, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between p-2 bg-gray-50 rounded"
                                >
                                  <button
                                    onClick={() => {
                                      const newCertificates = [
                                        ...formData.certificates,
                                      ];
                                      newCertificates.splice(index, 1);
                                      setFormData({
                                        ...formData,
                                        certificates: newCertificates,
                                      });
                                    }}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    ×
                                  </button>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm">
                                      {file.name || file.split("/").pop()}
                                    </span>
                                    {typeof file === "string" ? (
                                      // Handle URL string (existing uploaded file)
                                      file.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                                        <img
                                          src={file}
                                          alt="preview"
                                          className="w-8 h-8 object-cover rounded"
                                        />
                                      ) : (
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          className="h-8 w-8 text-[#4659f7]"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          stroke="currentColor"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                          />
                                        </svg>
                                      )
                                    ) : // Handle File object (newly uploaded file)
                                    file.type?.includes("image") ? (
                                      <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="w-8 h-8 object-cover rounded"
                                      />
                                    ) : (
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-[#4659f7]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        />
                                      </svg>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                      </div>
                      {formErrors.certificates && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.certificates}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        סרטון היכרות
                      </label>
                      <div
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          formErrors.introVideoUrl
                            ? "border-red-500"
                            : "border-[#e1e1e1]"
                        } bg-white hover:bg-gray-50 transition-colors`}
                      >
                        {formData.introVideoUrl ? (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  introVideoUrl: null,
                                })
                              }
                              className="text-red-500 hover:text-red-600"
                            >
                              הסר וידאו
                            </Button>
                            <video
                              src={
                                typeof formData.introVideoUrl === "string"
                                  ? formData.introVideoUrl
                                  : URL.createObjectURL(formData.introVideoUrl)
                              }
                              className="w-32 h-20 object-cover rounded"
                              controls
                            />
                          </>
                        ) : (
                          <div
                            className="cursor-pointer flex items-center gap-2 w-full justify-end text-[#9d9999]"
                            onClick={() => setShowVideoModal(true)}
                          >
                            <span>הקלט סרטון היכרות</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-[#4659f7]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      {formErrors.introVideoUrl && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.introVideoUrl}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* About Section - Full Width */}
                  <div className="col-span-full">
                    <label className="text-[#1d1d1d] text-sm font-medium text-right block mb-2">
                      קצת עליי
                    </label>
                    <Textarea
                      placeholder="כתוב כאן"
                      value={formData.about}
                      onChange={(e) =>
                        setFormData({ ...formData, about: e.target.value })
                      }
                      className={`min-h-[150px] text-right ${
                        formErrors.about ? "border-red-500" : "border-[#e1e1e1]"
                      }`}
                    />
                    {formErrors.about && (
                      <p className="text-red-500 text-sm text-right mt-1">
                        {formErrors.about}
                      </p>
                    )}
                  </div>

                                      <div className="flex flex-col gap-2">
                      <label className="text-[#1d1d1d] text-sm font-medium text-right">
                        בחר את אזור הזמן שלך
                      </label>
                      <Select
                        defaultValue={formData.timezone}
                        onValueChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            timezone: value,
                          }))
                        }
                      >
                        <SelectTrigger
                          className={`text-right ${
                            formErrors.timezone
                              ? "border-red-500"
                              : "border-[#e1e1e1]"
                          }`}
                        >
                          <SelectValue placeholder="בחר אזור זמן" />
                        </SelectTrigger>
                        <SelectContent>
                          {timezones.map((timezone) => (
                            <SelectItem key={timezone.value} value={timezone.value}>
                              {timezone.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.timezone && (
                        <p className="text-red-500 text-sm text-right">
                          {formErrors.timezone}
                        </p>
                      )}
                    </div>

                  {/* Grade Levels Section - Full Width */}
                  <div className="col-span-full">
                    <label className="text-[#1d1d1d] text-sm font-medium text-right block mb-2">
                      כיתות לימוד
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {gradeOptions.map((grade) => (
                        <div
                          key={grade.value}
                          onClick={() => {
                            const newGradeLevels =
                              formData.gradeLevels.includes(grade.value)
                                ? formData.gradeLevels.filter(
                                    (g) => g !== grade.value
                                  )
                                : [...formData.gradeLevels, grade.value];
                            setFormData({
                              ...formData,
                              gradeLevels: newGradeLevels,
                            });
                          }}
                          className={`cursor-pointer px-4 py-2 rounded-full ${
                            formData.gradeLevels.includes(grade.value)
                              ? "bg-[#4659f7] text-white"
                              : "bg-white border border-[#4659f7] text-[#4659f7]"
                          }`}
                        >
                          {grade.label}
                        </div>
                      ))}
                    </div>
                    {formErrors.gradeLevels && (
                      <p className="text-red-500 text-sm text-right mt-1">
                        {formErrors.gradeLevels}
                      </p>
                    )}
                  </div>

                  {/* Update Button */}
                  <div className="flex justify-end mt-6">
                    <Button
                      onClick={handleProfileUpdate}
                      disabled={isLoading}
                      className="bg-[#4659f7] text-white px-8 py-2 rounded-full hover:bg-[#3848d9] transition-colors"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <span>מעדכן...</span>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        </div>
                      ) : (
                        "עדכון פרופיל"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {profileTabs[0].active && (
                <div className="w-full">
                  <div className="flex flex-col gap-6 p-6 bg-white rounded-lg">
                    {reviews.map((review, index) => (
                      <div key={review.id} className="flex flex-col gap-4">
                        {/* Review header */}
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-12 h-12">
                              <img
                                src="/Review.png"
                                alt="Reviewer"
                                className="w-full h-full object-cover"
                              />
                            </Avatar>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-lg">
                                  {review.name}
                                </span>
                                <div className="flex">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <StarIcon
                                      key={star}
                                      className="w-5 h-5 text-yellow-400 fill-current"
                                    />
                                  ))}
                                </div>
                              </div>
                              <span className="text-gray-500 text-sm">
                                {review.date}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Review text */}
                        <p className="text-gray-700 whitespace-pre-line text-right">
                          {review.text}
                        </p>

                        {/* Review ratings */}
                        <div className="flex justify-end gap-6">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">זמינות:</span>
                            <span>{review.ratings.availability}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">שליטה בחומר:</span>
                            <span>{review.ratings.knowledge}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">מקצועיות:</span>
                            <span>{review.ratings.professionalism}</span>
                          </div>
                        </div>

                        {/* Separator */}
                        {index < reviews.length - 1 && (
                          <Separator className="my-4" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {profileTabs[1].active && (
                <Card className="flex w-[671px] items-start gap-2.5 p-5 relative bg-white rounded-xl border border-solid border-[#e1e1e1]">
                  <Button className="flex flex-col w-32 items-center justify-center gap-2.5 px-6 py-3 bg-[#4659f7] rounded-[100px] border border-solid border-[#e1e1e1]">
                    <div className="inline-flex items-center gap-2 relative">
                      <div className="relative w-fit mt-[-1.00px] font-normal text-white text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                        הסרה
                      </div>
                    </div>
                  </Button>

                  <div className="flex flex-col items-end justify-center gap-2.5 relative flex-1 grow">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-2xl text-left tracking-[0] leading-9 whitespace-nowrap [direction:rtl]">
                      בנק הפועלים
                    </div>

                    <Badge className="inline-flex items-center px-2.5 py-0.5 relative bg-[#4659f7] rounded-2xl">
                      <div className="relative w-fit font-text-sm-medium font-[number:var(--text-sm-medium-font-weight)] text-white text-[length:var(--text-sm-medium-font-size)] text-center tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] whitespace-nowrap [direction:rtl] [font-style:var(--text-sm-medium-font-style)]">
                        חשבון בנק
                      </div>
                    </Badge>

                    <div className="relative w-fit font-normal text-[#1d1d1d] text-base tracking-[0] leading-6 whitespace-nowrap">
                      123-4558
                    </div>

                    <div className="relative w-fit font-normal text-[#1d1d1d] text-sm text-left tracking-[0] leading-[21px] whitespace-nowrap [direction:rtl]">
                      ברירת מחדל
                    </div>
                  </div>

                  <img
                    className="relative w-11 h-11"
                    alt="Hugeicons bank"
                    src="/hugeicons_bank.png"
                  />
                </Card>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Add new logout button in the top right corner */}
      <Button
        onClick={handleLogout}
        disabled={isLoadingLogout}
        className={`absolute top-4 right-4 flex items-center justify-center gap-2.5 p-2.5 bg-red-500 hover:bg-red-600 rounded-[50px] text-white ${
          isLoadingLogout ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        {isLoadingLogout ? (
          <Loader className="w-5 h-5" style={{ animation: `spin 1s linear infinite` }} />
        ) : (
          <>
            <LogOut className="w-5 h-5" />
            <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
              התנתק
            </div>
          </>
        )}
      </Button>

      {showVideoModal && <VideoRecordingModal />}
    </div>
  );
};

export default TeacherProfile;
