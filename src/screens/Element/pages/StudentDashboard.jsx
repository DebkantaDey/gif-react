import { CalendarIcon, ClockIcon, EditIcon, LineChartIcon, PlusIcon, TrophyIcon, XIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Badge } from "../../../components/ui/badge";
import { Card, CardContent, CardHeader } from "../../../components/ui/card";
import { Progress } from "../../../components/ui/progress";
import { Button } from "../../../components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../components/ui/tabs";
import Header from "../../parent/Header";
import { useSelector } from "react-redux";
import axios from "axios";

export const StudentDashboard = () => {
  // Daily streak data
  const dailyStreakData = [
    { day: "יום ב׳", count: "0", active: false },
    { day: "יום א׳", count: "0", active: false },
    { day: "יום ש׳", count: "0", active: false },
    { day: "יום ו׳", count: "0", active: false },
    { day: "יום ה׳", count: "0", active: false },
    { day: "יום ד׳", count: "0", active: false },
    { day: "יום ג׳", count: "1", active: true },
    { day: "יום ב׳", count: "0", active: true },
    { day: "יום א׳", count: "3", active: true },
  ];

  // Learning progress data
  const learningProgressData = [
    {
      title: "הושלמו",
      value: "07",
      bgColor: "bg-[#ef4e281a]",
      icon: "/close.svg",
      iconWrapper: true,
    },
    {
      title: "נקבעו",
      value: "03",
      bgColor: "bg-[#ea00371a]",
      icon: "/rocket.svg",
    },
    {
      title: "לרמה הבאה",
      value: "01",
      bgColor: "bg-[#f1d9321a]",
      icon: "/check-rounded.svg",
    },
    {
      title: "לא הושלם",
      value: "05",
      bgColor: "bg-[#4e43f51a]",
      icon: "/lucide_award.svg",
      iconWrapper: true,
    },
  ];

  const skillTags = [
    {
      title: "אוצר מילים",
      icon: "/lucide_award.svg",
      iconAlt: "Vocabulary Icon",
    },
    {
      title: "קשוב",
      icon: "/mage_light-bulb.svg",
      iconAlt: "Attentive Icon",
    },
    {
      title: "פותר בעיות",
      icon: "/mage_book.svg",
      iconAlt: "Problem Solver Icon",
    },
    {
      title: "יצירתי",
      icon: "/mage_light-bulb (1).svg",
      iconAlt: "Creative Icon",
    },
  ];


  // Interest tags data
  const interestTags = Array(6).fill("כדורגל");

  // Lesson history data
  const lessonHistory = Array(6).fill({
    title: "קריאה והגיה בעברית למתקדמים",
    completionDate: "5.5.25",
    points: "4 נק׳",
    instructor: "אבשלום קור",
    duration: "40 דק׳",
    time: "09:00",
    image: "/unsplash-mq2xybhimkm.png",
  });


  const [studentData, setStudentData] = useState(null)
  useEffect(() => {
    const getChildrenData = async () => {
      try {
        const response = await axios.get(`${axios.defaults.baseURL}parent/get-children`)
        console.log(response)
        setStudentData(response)
      }
      catch (error) {
        console.log(error)
      }
    }
    getChildrenData()
  }, [])

  return (
    <>
      <Header />

      <div className="flex flex-col items-start w-full">
        {/* Header Section */}
        <div className="flex flex-col w-full items-start px-4 md:px-16 py-4 relative bg-[#fadb391a] overflow-hidden">
          {/* User Profile Section */}
          <div className="flex items-end justify-end gap-2 relative w-full">
            <div>
              <div className="inline-flex items-center gap-2.5 relative">
                <div className="font-normal text-xl sm:text-2xl md:text-[32px] leading-9 text-[#010527] tracking-[0] whitespace-nowrap [direction:rtl]">
                  יעל בן ארי
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 relative w-full">
                <div className="flex items-center justify-end gap-1 relative">
                  <div className="text-xs sm:text-sm md:text-base font-medium tracking-[0] leading-5 text-[#010527]">
                    20
                  </div>
                  <img className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6" alt="Star" src="/star.svg" />
                </div>
                <div className="text-sm sm:text-base md:text-lg leading-9 text-[#010527] tracking-[0] whitespace-nowrap [direction:rtl]">
                  שלב 4
                </div>
                <img className="w-6 sm:w-8 md:w-10" src="/cup.svg" alt="" />
              </div>
            </div>

            <img src="/img.svg" className="w-12 sm:w-16 md:w-20 ml-4" alt="" />
          </div>

          {/* Main Cards Section */}
          <div className="flex flex-col lg:flex-row items-start gap-4 mt-4 relative w-full">
            {/* Daily Streak Card */}
            <Card className="w-full lg:w-1/2 flex flex-col items-start gap-3 p-4 bg-white shadow-none rounded-xl border-none">
              <CardHeader className="flex flex-col items-end pt-3 pb-2 px-0 w-full">
                <div className="items-start justify-around gap-2.5 px-3 py-0 w-full flex">
                  <div className="flex items-center justify-end gap-2 relative flex-1">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                      רצף התמדה יומיומי
                    </div>
                    {/* <CalendarIcon className="relative w-5 h-5" /> */}
                    <img src="/calendar.svg" alt="img not found" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-0 w-full">
                <div className="flex flex-wrap gap-2 justify-center">
                  {dailyStreakData.map((item, index) => (
                    <div
                      key={index}
                      className={`flex-col h-[90px] sm:h-[114px] items-center justify-center gap-2 p-2 flex-1 min-w-[80px] sm:min-w-[100px] flex relative ${
                        item.active
                          ? "[background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                          : "bg-[#ef4e281a]"
                      } rounded-lg`}
                    >
                      <img
                        className="relative w-[29.89px] h-[29.89px]"
                        alt="Vibe vibe"
                        src="/vibe.svg"
                      />
                      <div className="flex flex-col items-start gap-1 relative self-stretch w-full">
                        <div
                          className={`relative self-stretch mt-[-1.00px] font-normal text-xs text-center tracking-[-0.28px] leading-4 [direction:rtl] ${item.active ? "text-white" : "text-[#010527]"}`}
                        >
                          {item.day}
                        </div>
                        <div
                          className={`relative self-stretch font-normal text-xs text-center tracking-[-0.28px] leading-4 ${item.active ? "text-white" : "text-[#010527]"}`}
                        >
                          {item.count}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="items-start pt-3 pb-4 px-0 flex flex-col relative w-full">
                  <div className="items-start gap-2.5 px-3 py-0 w-full flex">
                    <div className="inline-flex items-center gap-2 relative self-stretch">
                      <div className="relative w-fit font-normal text-[#010527] text-base tracking-[0] leading-4 whitespace-nowrap">
                        59%
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2.5 relative flex-1 self-stretch grow rotate-180">
                      <Progress
                        value={59}
                        className="h-2 bg-[#4e43f51a] rounded-[100px]"
                      />
                    </div>

                    <div className="inline-flex items-center gap-2 relative self-stretch">
                      <div className="relative w-fit font-normal text-[#010527] text-base tracking-[0] leading-4 whitespace-nowrap">
                        Lv . 4
                      </div>
                      <img src="/cup.svg" alt="" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Learning Progress Card */}
            <Card className="w-full lg:w-1/2 flex flex-col items-start gap-3 bg-white border-none shadow-none rounded-xl">
              <CardContent className="p-4 w-full">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {learningProgressData.map((item, index) => (
                    <div
                      key={index}
                      className={`flex flex-col items-center justify-center gap-1 p-2 ${item.bgColor} rounded-lg`}
                    >
                      <div className="flex flex-col items-center gap-1 relative self-stretch w-full">
                        <div className="flex w-[46px] h-[46px] items-center justify-center gap-[10.95px] px-[3.29px] py-[4.38px] relative bg-white rounded-[109.52px]">
                          {item.iconWrapper ? (
                            // <div className="relative w-6 h-6">
                            <img
                              className={
                                index === 0
                                  ? "w-[22px] h-[22px]"
                                  : "w-[22px] h-[22px]"
                              }
                              alt="Group"
                              src={item.icon}
                            />
                            // </div>
                          ) : (
                            <img
                              className="relative w-6 h-6"
                              alt="Icon"
                              src={item.icon}
                            />
                          )}
                        </div>
                        <div className="relative self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-[42px] text-center tracking-[-0.28px] leading-[53px]">
                          {item.value}
                        </div>
                      </div>
                      <div className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#010527] text-base text-center tracking-[-0.28px] leading-5 [direction:rtl]">
                        {item.title}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="items-start pt-3 pb-4 px-0 flex flex-col relative w-full">
                  <div className="items-start gap-2.5 px-3 py-0 w-full flex">
                    <div className="inline-flex items-center gap-2 relative self-stretch">
                      <div className="relative w-fit [font-family:'Roboto',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-4 whitespace-nowrap">
                        59%
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2.5 relative flex-1 self-stretch grow rotate-180">
                      <Progress
                        value={59}
                        className="h-2 bg-[#4e43f51a] rounded-[100px]"
                      />
                    </div>

                    <div className="inline-flex items-center gap-2 relative self-stretch">
                      <div className="relative w-fit [font-family:'Roboto',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-4 whitespace-nowrap">
                        Lv . 4
                      </div>
                      <img src="/cup.svg" alt="" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-4 md:px-16 w-full bg-[#F6F7FF] pb-8">
          {/* Skills and Interests Section */}
          <div className="flex flex-col lg:flex-row gap-4 py-4 w-full">
            {/* Accumulated Tags */}
            <Card className="w-full lg:w-1/2 border-none bg-white rounded-xl">
              <CardContent className="flex flex-col items-start gap-3 p-0">
                <div className="flex flex-col items-end pt-3 pb-2 w-full">
                  <div className="flex items-start justify-around gap-2.5 px-3 py-0 w-full">
                    <div className="flex items-center justify-end gap-2 flex-1">
                      <div className="w-fit [font-family:'Secular_One',Helvetica] text-black text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl] font-normal">
                        תגיות שנצברו
                      </div>
                      <img className="w-5 h-5" alt="Chart" src="/chart.svg" />
                    </div>
                  </div>
                </div>

                <div className="h-40 w-full border-b border-[#f3f3f3]">
                  <div className="h-[148px] flex items-center justify-center gap-2 px-4 py-1 w-full">
                    {skillTags.map((skill, index) => (
                      <div
                        key={index}
                        className="flex flex-col h-[140px] items-center justify-center gap-1 p-2 flex-1 bg-[#ffffff1a] rounded-lg border-[0.3px] border-solid border-[#c3c3c3]"
                      >
                        <div className="flex flex-col h-full items-center justify-center gap-5 w-full">
                          <div className="flex flex-col items-center gap-1 w-full">
                            <div className="flex w-[60.75px] h-[60.75px] items-center justify-center gap-[14.46px] px-[4.34px] py-[5.79px] bg-[#fde6eb] rounded-full">
                              <div className="relative w-6 h-6">
                                <img
                                  className="w-full h-full object-contain"
                                  alt={skill.iconAlt}
                                  src={skill.icon}
                                />
                              </div>
                            </div>
                          </div>

                          <div
                            className={`text-center ${index === 0 || index === 3 ? "[font-family:'Roboto',Helvetica] font-semibold text-black" : "[font-family:'Secular_One',Helvetica] font-normal text-[#010527]"} text-base tracking-[-0.28px] leading-5 [direction:rtl]`}
                          >
                            {skill.title}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Areas of Interest */}
            <Card className="w-full lg:w-1/2 border-none bg-white rounded-xl">
              <CardContent className="flex flex-col items-end justify-center gap-4 p-4">
                <div className="flex items-start justify-around gap-2.5 w-full">
                  <div className="flex items-center justify-between flex-1">
                    <img src="/edit-3.svg" alt="" />
                    <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] text-[#010527] text-base text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl] font-normal">
                      תחומי עניין
                    </div>
                  </div>
                </div>

                <div className="inline-flex flex-col items-end gap-2 opacity-80">
                  <div className="flex flex-wrap items-start gap-2.5 justify-end">
                    {interestTags.slice(0, 5).map((tag, index) => (
                      <Badge
                        key={index}
                        className="inline-flex items-center shadow-none justify-center gap-2 px-2 py-1 cursor-pointer bg-[#FADB391A] hover:bg-[#FADB391A] rounded-xl"
                      >
                        <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1ca47e] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                          {tag}
                        </div>
                        <img src="/x.svg" alt="" />
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-start gap-2.5 justify-end">
                    <Badge className="inline-flex items-center justify-center shadow-none gap-2 px-2 py-1 cursor-pointer bg-[#FADB391A] hover:bg-[#FADB391A] rounded-xl">
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1ca47e] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                        {interestTags[5]}
                      </div>
                      <img src="/x.svg" alt="" />
                    </Badge>
                  </div>
                </div>

                <div className="flex h-12 items-center justify-between w-full bg-white rounded-xl border border-[#c3c3c3]">
                  <Button
                    className="h-full flex items-center gap-2.5 p-3 mt-[-1px] mb-[-1px] bg-[#4659f7] rounded-[12px_0px_0px_12px]"
                    variant="default"
                  >
                    <img src="/plus.svg" alt="" />
                  </Button>

                  <div className="inline-flex items-center justify-center gap-2.5 px-3 py-0">
                    <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] text-[#777777] text-base text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl] font-normal">
                      הוסף תחומי עניין
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Section */}
          <Card className="w-full border bg-white py-4 sm:py-8 px-3 border-[#e1e1e1] rounded-xl">
            {/* Tabs Section */}
            <Tabs defaultValue="history" className="w-full">
              <TabsList className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-4 bg-transparent p-0">
                <TabsTrigger
                  value="inProgress"
                  className="flex flex-col w-[200px] h-12 items-center justify-center gap-2.5 px-6 py-3 bg-[#4659f733] rounded-[100px] data-[state=active]:bg-[#4659f7]"
                >
                  <div className="inline-flex items-center gap-2">
                    <div className="relative w-fit [font-family:'Roboto',Helvetica] font-normal text-white text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                      בתהליך
                    </div>
                    <img className="w-6 h-6" alt="Gallery" src="/gallery.svg" />
                  </div>
                </TabsTrigger>

                <TabsTrigger
                  value="history"
                  className="flex flex-col w-[200px] h-12 items-center justify-center gap-2.5 px-6 py-3 bg-[#4659f733] rounded-[100px] data-[state=active]:bg-[#4659f7]"
                >
                  <div className="inline-flex items-center gap-2">
                    <div className="[font-family:'Secular_One',Helvetica] leading-4 relative w-fit font-normal text-white text-base text-left tracking-[0] whitespace-nowrap [direction:rtl]">
                      היסטורית שיעורים
                    </div>
                    <img className="w-6 h-6" alt="Gallery" src="/gallery.svg" />
                  </div>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="history" className="mt-4 sm:mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {lessonHistory.map((lesson, index) => (
                    <Card
                      key={index}
                      className="flex flex-col sm:flex-row items-start gap-3 p-3 bg-white rounded-2xl border border-solid border-[#e1e1e1]"
                    >
                      <CardContent className="flex-1 flex flex-col gap-4 p-0">
                        <div className="flex flex-col items-start gap-3 w-full">
                          <div className="flex items-start justify-between w-full">
                            <div className="inline-flex items-center gap-2">
                              <Badge className="inline-flex items-center gap-1 px-3 py-2 shadow-none bg-[#e9fff4] hover:bg-[#e9fff4] rounded-[100px]">
                                <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                  הושלם בתאריך {lesson.completionDate}
                                </div>
                              </Badge>
                            </div>

                            <div className="w-[276px] h-12 mt-[-1.00px] [font-family:'Secular_One',Helvetica] text-[#010527] text-base tracking-[0] leading-6 [direction:rtl] font-normal">
                              {lesson.title}
                            </div>
                          </div>

                          <div className="flex items-center justify-end gap-2 w-full">
                            <div className="inline-flex items-center">
                              <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                {lesson.points}
                              </div>
                              <img
                                className="w-[18.33px] h-[17.44px]"
                                alt="Vector"
                                src="/star.svg"
                              />
                            </div>

                            <div className="inline-flex items-center gap-1">
                              <div className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                {lesson.instructor}
                              </div>
                              <div className="w-6 h-6 rounded-full overflow-hidden">
                                <div className="w-full h-full bg-[url(/img-1.svg)] bg-cover bg-[50%_50%]" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-2">
                          <Badge className="inline-flex items-center gap-1 px-3 py-1 cursor-pointer shadow-none bg-[#FADB391A] hover:bg-[#FADB391A] rounded-[100px]">
                            <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                              {lesson.duration}
                            </div>
                            <ClockIcon className="w-3.5 h-3.5 text-[#F25822]" />
                          </Badge>

                          <Badge className="inline-flex items-center gap-1 px-3 py-1 cursor-pointer shadow-none bg-[#FADB391A] hover:bg-[#FADB391A] rounded-[100px]">
                            <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                              {lesson.time}
                            </div>
                            <ClockIcon className="w-3.5 h-3.5 text-[#F25822]" />
                          </Badge>
                        </div>
                      </CardContent>
                      <div className="w-full sm:w-[180px] h-[200px] sm:h-full rounded-xl overflow-hidden">
                        <img
                          className="w-full h-full object-cover"
                          alt="Lesson thumbnail"
                          src={`/unsplash-mq2xybhimkm${index > 0 ? `-${index}` : ""}.png`}
                        />
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;