import { Edit3Icon, Share2Icon, StarIcon, LogOut } from "lucide-react";
import { useContext } from "react";
import React, { useState, useEffect } from "react";
import { Avatar } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Separator } from "../../components/ui/separator";
import { AuthContext } from "../../context/AuthProvider";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "../../components/ui/pagination";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/module/auth/authSlice"; 
import { useDispatch } from "react-redux";

export const TeacherProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    about: "",
    education: "",
    experienceYears: "",
    gradeLevels: [],
  });
  const [isLoading, setIsLoading] = useState(false);
   const { userDetails } = useContext(AuthContext);

  // useEffect(() => {
  //   const fetchTeacherProfile = async () => {
  //     try {
  //       const accessToken = localStorage.getItem("accessToken");
  //       if (!accessToken) {
  //         navigate("/login");
  //         return;
  //       }

  //       const response = await axios.get("/teacher/get-teacher-profile", {
  //         headers: {
  //           "Authorization": `Bearer ${accessToken}`,
  //           "Content-Type": "application/json",
  //         },
  //       });

  //       if (response.data.status === "success") {
  //         const teacherData = response.data.data;
  //         setUserData(teacherData.user);
  //         setFormData({
  //           fullName: teacherData.user.name || "",
  //           phone: teacherData.user.phone || "", // Phone not available in API response
  //           about: teacherData.about || "",
  //           education: teacherData.education || "",
  //           experienceYears: teacherData.experienceYears || "",
  //           gradeLevels: teacherData.gradeLevels || [],
  //         });
  //       }
  //     } catch (error) {
  //       console.error("Error fetching teacher profile:", error);
  //       navigate("/login");
  //     }
  //   };

  //   fetchTeacherProfile();
  // }, [navigate]);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
    } catch (error) {
      // Ignore error, proceed to clear local storage and redirect
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userDetails");
      navigate("/");
    }
  };

  const handleProfileUpdate = async () => {
    try {
      setIsLoading(true);
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) {
        navigate("/login");
        return;
      }

      const response = await axios.patch(
        "/teacher/update-teacher-profile",
        {
          name: formData.fullName,
          phone: formData.phone,
          about: formData.about,
          education: formData.education,
          experienceYears: formData.experienceYears,
          gradeLevels: formData.gradeLevels,
        },
        {
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status === "success") {
        // Update local user data
        setUserData(prev => ({
          ...prev,
          name: formData.fullName
        }));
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
    { name: "פרטי בנק", icon: "/Group 1597885068.png", active: false },
    { name: "ביקורות", icon: "/Group 1597885067.png", active: false },
    { name: "עדכן סרטון מבוא", icon: "/Group 1597885066.png", active: true },
  ])

  const handleTabClick = (index) => {
    const updatedTabs = profileTabs.map((tab, i) => {
      if (i === index) {
        return { ...tab, active: true }
      }
      return { ...tab, active: false }
    })
    setProfileTabs(updatedTabs)
  }

  return (
    <div className="relative w-full bg-[#f6f7ff]">
      {/* Browser toolbar */}

      {/* Main navigation bar */}
      {/* <div className="flex w-full h-[60px] items-center justify-between px-12 py-0 absolute left-0 bg-[#4659f7]">
        <div className="flex items-center justify-center gap-5 relative self-stretch">
          <div className="flex items-center gap-1 relative self-stretch">
            <div className="gap-1 self-stretch inline-flex items-center relative">
              <div className="inline-flex flex-col items-end justify-center gap-2 px-2.5 py-0 relative self-stretch">
                <div className="relative self-stretch [font-family:'Secular_One',Helvetica] font-normal text-white text-base tracking-[0] leading-4 [direction:rtl]">
                  יעל
                </div>
                <div className="relative w-[55px] [font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-3 [direction:rtl]">
                  רמה 4
                </div>
              </div>
              <div className="gap-2.5 rounded-[100px] overflow-hidden inline-flex items-center relative">
                <div className="relative w-12 h-12 rounded-[1000px] [background:url(..//img.png)_50%_50%_/_cover]" />
              </div>
            </div>
          </div>
        </div>

        <div className="justify-end gap-5 px-1 py-0 inline-flex items-center relative self-stretch">
          <div className="gap-1 inline-flex items-center relative self-stretch">
            <div className="relative w-10 h-10">
              <div className="relative h-[43px] top-[-3px]">
                <div className="flex w-10 h-10 items-center justify-center gap-2.5 absolute top-[3px] left-0 bg-white rounded-[100px]">
                  <img
                    className="relative w-5 h-5"
                    alt="Notification"
                    src="/notification.svg"
                  />
                </div>
                <Badge className="absolute w-4 h-4 top-0 left-[23px] bg-[#ed2f34] rounded-lg border-2 border-solid border-white p-0" />
              </div>
            </div>
          </div>
        </div>

        <div className="inline-flex items-center justify-end gap-5 px-3 py-2 relative self-stretch">
          <div className="flex w-[200px] items-center justify-between px-3 py-2.5 relative self-stretch bg-white rounded-[100px]">
            <div className="relative w-fit [font-family:'Inter',Helvetica] font-medium text-[#a9a9a9] text-sm text-center tracking-[-0.28px] leading-[normal] [direction:rtl]">
              חיפוש באפליקציה
            </div>
            <img
              className="relative w-5 h-[20.57px]"
              alt="Search normal"
              src="/search-normal.svg"
            />
          </div>
        </div>

        <div className="flex items-start justify-center gap-1 relative flex-1 self-stretch">
          {navItems.map((item, index) => (
            <div
              key={index}
              className={`inline-flex items-center gap-2.5 px-4 py-2 relative self-stretch ${item.active ? "border-b border-white" : ""}`}
            >
              {item.icon && (
                <div className="relative w-[27px] h-6 bg-[url(${item.icon})] bg-[100%_100%]" />
              )}
              <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-white text-base text-left tracking-[0] leading-[normal] whitespace-nowrap [direction:rtl]">
                {item.name}
              </div>
            </div>
          ))}
          <div className="relative self-stretch w-[49px]" />
        </div>

        <div className="inline-flex flex-col items-end justify-center gap-1 px-0 py-1 relative self-stretch">
          <div className="flex flex-col w-[388px] items-end justify-center gap-2 relative">
            <div className="relative w-[60.9px] h-[42.2px] overflow-hidden">
              <img
                className="absolute w-[60px] h-[37px]"
                alt="Group"
                src="/group.png"
              />
            </div>
          </div>
        </div>
      </div> */}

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
                <div className="flex items-center justify-between relative self-stretch w-full">
                  <div className="flex w-[587.5px] items-center gap-4 relative">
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

                  <div className="flex items-end justify-end gap-4 relative">
                    <div className="inline-flex flex-col items-center justify-center gap-2.5 px-0 py-2.5 relative">
                      <div className="inline-flex items-center gap-2.5 relative">
                        <img
                          className="relative w-[30px] h-[30px]"
                          alt="Material symbols"
                          src="/material-symbols-verified-rounded.svg"
                        />
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-black text-[32px] text-left tracking-[-0.28px] leading-9 whitespace-nowrap [direction:rtl]">
                          {userDetails?.name || ""}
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

                    <Avatar className="w-[95px] h-[95px] rounded-[15555px]">
                      {/* <div className="flex w-[95px] h-[95px] items-center gap-2.5 relative rounded-[15555px] [background:url(..//frame-2147223216.png)_50%_50%_/_cover]" /> */}
                      <img src="/user_img.png" alt="" />
                    </Avatar>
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
                              ${tab.active ? "bg-[#4659f7] text-white" : "bg-white border border-solid border-[#4659f7]"} 
                              rounded-[100px]`}
                            onClick={() => handleTabClick(index)}
                          >
                            <div className="inline-flex items-center gap-2 relative">
                              <div
                                className={`relative w-fit [font-family:'Inter',Helvetica] font-normal text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl] ${tab.active ? "text-white" : "text-[#1d1d1d]"}`}
                              >
                                {tab.name}
                              </div>
                              <img src={tab.icon} alt="" className={`w-6 h-6 ${tab.active ? "brightness-0 invert" : ""}`} />
                            </div>
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>
                </div>
              </div>

              {/* Form fields */}
              {profileTabs[2].active &&
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex flex-col items-end gap-4 relative self-stretch w-full">
                    {/* Name field */}
                    <div className="flex items-start justify-end gap-4 relative self-stretch w-full">
                      <div className="h-[88px] items-end gap-1 flex-1 grow flex flex-col relative">
                        <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                          שם מלא
                        </label>
                        <Input
                          placeholder="שם מלא"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="flex items-center justify-end gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl] text-[#bababa]"
                        />
                      </div>
                    </div>

                    {/* Phone and timezone */}
                    <div className="flex items-start justify-end gap-4 relative self-stretch w-full">
                      <div className="h-[88px] items-start gap-1 flex-1 grow flex flex-col relative">
                        <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                          מספר טלפון
                        </label>
                        <Input
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="flex items-center justify-end gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] text-right text-[#bababa]"
                        />
                      </div>

                      <div className="h-[88px] items-start gap-1 flex-1 grow flex flex-col relative">
                        <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                          אזור זמן
                        </label>
                        <Select>
                          <SelectTrigger className="items-center flex gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl]">
                            <SelectValue
                              placeholder="ירושלים, ישראל"
                              className="text-[#bababa]"
                            />
                          </SelectTrigger>
                        </Select>
                      </div>
                    </div>

                    {/* About me */}
                    <div className="flex items-start justify-end gap-4 relative self-stretch w-full">
                      <div className="w-[874px] items-start gap-1 flex flex-col relative">
                        <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                          קצת עליי
                        </label>
                        <Textarea
                          placeholder="כתוב כאן"
                          value={formData.about}
                          onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                          className="h-[193px] items-start justify-end flex gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl] text-[#bababa]"
                        />
                      </div>
                    </div>

                    {/* Education dropdown */}
                    <div className="h-[88px] items-end justify-between self-stretch w-full flex flex-col relative">
                      <label className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                        בחר את ההשכלה שלך
                      </label>
                      <Select
                        value={formData.education}
                        onValueChange={(value) => setFormData({ ...formData, education: value })}
                      >
                        <SelectTrigger className="items-center flex gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl]">
                          <SelectValue
                            placeholder="תואר ראשון"
                            className="text-[#9d9999]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="תואר ראשון">תואר ראשון</SelectItem>
                          <SelectItem value="תואר שני">תואר שני</SelectItem>
                          <SelectItem value="תואר שלישי">תואר שלישי</SelectItem>
                          <SelectItem value="תעודת הוראה">תעודת הוראה</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Teaching experience */}
                    <div className="items-start gap-1 self-stretch w-full flex flex-col relative">
                      <label className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                        ניסיון הוראה
                      </label>
                      <Select
                        value={formData.experienceYears}
                        onValueChange={(value) => setFormData({ ...formData, experienceYears: value })}
                      >
                        <SelectTrigger className="items-center flex gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl]">
                          <SelectValue
                            placeholder="3 שנים"
                            className="text-[#9d9999]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 שנה</SelectItem>
                          <SelectItem value="2">2 שנים</SelectItem>
                          <SelectItem value="3">3 שנים</SelectItem>
                          <SelectItem value="4">4 שנים</SelectItem>
                          <SelectItem value="5">5 שנים</SelectItem>
                          <SelectItem value="5+">5+ שנים</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Grade levels */}
                    <div className="items-start gap-1 self-stretch w-full flex flex-col relative">
                      <label className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#1d1d1d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                        בחר את דרגות הכיתות שאתה רוצה ללמד
                      </label>
                      <Select
                        value={formData.gradeLevels}
                        onValueChange={(value) => setFormData({ ...formData, gradeLevels: value })}
                      >
                        <SelectTrigger className="items-center flex gap-2 px-6 py-4 relative self-stretch w-full bg-white rounded-lg border border-solid border-[#e1e1e1] [direction:rtl]">
                          <SelectValue
                            placeholder="א-ב"
                            className="text-[#9d9999]"
                          />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1st">כיתה א</SelectItem>
                          <SelectItem value="2nd">כיתה ב</SelectItem>
                          <SelectItem value="3rd">כיתה ג</SelectItem>
                          <SelectItem value="4th">כיתה ד</SelectItem>
                          <SelectItem value="5th">כיתה ה</SelectItem>
                          <SelectItem value="6th">כיתה ו</SelectItem>
                          <SelectItem value="7th">כיתה ז</SelectItem>
                          <SelectItem value="8th">כיתה ח</SelectItem>
                          <SelectItem value="9th">כיתה ט</SelectItem>
                          <SelectItem value="10th">כיתה י</SelectItem>
                          <SelectItem value="11th">כיתה יא</SelectItem>
                          <SelectItem value="12th">כיתה יב</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Create button */}
                  <Button 
                    onClick={handleProfileUpdate}
                    disabled={isLoading}
                    className="flex w-[222px] h-12 items-center justify-center gap-2.5 px-6 py-3 relative bg-[#4659f7] rounded-[100px] border border-solid border-[#e1e1e1] text-white"
                  >
                    <div className="inline-flex items-center gap-2 relative">
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                        {isLoading ? "מעדכן..." : "עדכון"}
                      </div>
                    </div>
                  </Button>
                </div>
              }
              {profileTabs[0].active &&
                <div className="flex flex-col h-full items-end gap-3 px-8 py-6 w-full mb-[-307.00px] border-b border-[#e1e1e1]">
                  <div className="flex flex-col items-center gap-4 w-full">
                    <div className="flex flex-col h-[847px] items-end gap-2 px-0 py-4 w-full">
                      {/* Reviews list */}
                      {reviews.map((review, index) => (
                        <div
                          key={review.id}
                          className="flex flex-col items-end gap-4 w-full"
                        >
                          <div className="flex items-start justify-end gap-3 w-full">
                            <div className="flex flex-col items-end gap-5 flex-1">
                              {/* Review header with name and date */}
                              <div className="flex flex-col items-end justify-center gap-[3px] w-full">
                                <div className="inline-flex items-start justify-end gap-[3px]">
                                  <div className="w-[113.17px] relative h-6 flex items-center">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                      <img
                                        key={i}
                                        className={`relative w-[23px] h-6 top-0`}
                                        alt="StarIcon icon"
                                        src="/star.png"
                                      />
                                    ))}
                                  </div>
                                  <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                    {review.name}
                                  </div>
                                </div>
                                <div className="self-stretch [font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm tracking-[0] leading-5 [direction:rtl]">
                                  {review.date}
                                </div>
                              </div>

                              {/* Review text */}
                              <div className="flex flex-col items-end gap-4 w-full">
                                <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-7 [direction:rtl] whitespace-pre-line">
                                  {review.text}
                                </div>
                              </div>

                              {/* Review ratings */}
                              <div className="flex items-start justify-end gap-5 w-full">
                                <div className="inline-flex items-start gap-2">
                                  <div className="font-normal text-right w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    {review.ratings.availability}
                                  </div>
                                  <div className="font-bold [direction:rtl] w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    זמינות
                                  </div>
                                </div>
                                <div className="inline-flex items-center justify-center gap-2">
                                  <div className="font-normal text-right w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    {review.ratings.knowledge}
                                  </div>
                                  <div className="font-semibold [direction:rtl] w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    שליטה בחומר
                                  </div>
                                </div>
                                <div className="inline-flex items-start gap-2">
                                  <div className="font-normal text-right w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    {review.ratings.professionalism}
                                  </div>
                                  <div className="font-semibold [direction:rtl] w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] text-[#010527] text-base tracking-[0] leading-7 whitespace-nowrap">
                                    מקצועיות
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Reviewer avatar */}
                            <div className="inline-flex items-center gap-2">
                              <Avatar className="w-[42px] h-[42px]">
                                <img
                                  className="w-[42px] h-[42px] object-cover"
                                  alt="User"
                                  src="/Review.png"
                                />
                              </Avatar>
                            </div>
                          </div>

                          {/* Separator between reviews */}
                          {index < reviews.length - 1 && (
                            <Separator className="w-full h-px" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              }
              {profileTabs[1].active &&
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
              }
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Add new logout button in the top right corner */}
      <Button 
        onClick={handleLogout}
        className="absolute top-4 right-4 flex items-center justify-center gap-2.5 p-2.5 bg-red-500 hover:bg-red-600 rounded-[50px] text-white"
      >
        <LogOut className="w-5 h-5" />
        <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
          התנתק
        </div>
      </Button>
    </div>
  );
};

export default TeacherProfile