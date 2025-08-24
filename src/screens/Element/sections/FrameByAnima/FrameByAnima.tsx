import { ArrowLeftIcon, ArrowRightIcon, ClockIcon, FlagIcon, StarIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import CircularProgress from "../../../../components/ui/CircularProgressbar";
import DailyActivityprogressbig from "../../../../components/ui/DailyActivityprogressbig";
import DailyActivityprogresssmall from "../../../../components/ui/DailyActivityprogresssmall";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slider.css"; // Import the custom slider CSS


export const FrameByAnima = (): JSX.Element => {
  // Daily activities data
  const dailyActivities = {
    dailyCompleted: "5/6",
    journalCompleted: "5/6",
    totalHours: "20hrs",
  };

  // Reading journal data
  const readingJournalItems = [
    {
      title: "סיפור חנוכה חלק א׳",
      expiry: "תוקף25/10/2025",
      stars: "20",
      progress: "40%",
    },
    {
      title: "סיפור חנוכה חלק א׳",
      expiry: "תוקף25/10/2025",
      stars: "20",
      progress: "40%",
    },
    {
      title: "סיפור חנוכה חלק א׳",
      expiry: "תוקף25/10/2025",
      stars: "20",
      progress: "40%",
    },
  ];

  // Upcoming classes data
  const upcomingClasses = [
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-6.png",
      joinNow: false,
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-1.png",
      joinNow: false,
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-8.png",
      joinNow: false,
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-9.png",
      joinNow: false,
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-4.png",
      joinNow: false,
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-11.png",
      joinNow: true,
    },
  ];

  // Tasks and goals data
  const tasksAndGoals = [
    {
      title: "השלמת 20 שיעורים בעברית",
      completion: "65% מהתלמידים עמדו ביעד זה",
      completionTime: "זמן השלמה:שבוע",
    },
    {
      title: "השלמת 20 שיעורים בעברית",
      completion: "65% מהתלמידים עמדו ביעד זה",
      completionTime: "זמן השלמה:שבוע",
    },
    {
      title: "השלמת 20 שיעורים בעברית",
      completion: "65% מהתלמידים עמדו ביעד זה",
      completionTime: "זמן השלמה:שבוע",
    },
    {
      title: "השלמת 20 שיעורים בעברית",
      completion: "65% מהתלמידים עמדו ביעד זה",
      completionTime: "זמן השלמה:שבוע",
    },
  ];

  // History-based classes data
  const historyBasedClasses = [
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-6.png",
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-7.png",
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-8.png",
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-9.png",
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-10.png",
    },
    {
      title: "קריאה והגיה בעברית למתקדמים",
      teacher: "מורה: אבשלום קור",
      time: "16:00",
      image: "/unsplash-mq2xybhimkm-11.png",
    },
  ];

  const [popupOpen, setIsPopupOpen] = React.useState(false);
  // const [setSelectedClass, setSelectedClass] = React.useState(null);
  const navigate = useNavigate();

  // Update the slider settings
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    prevArrow: <ArrowLeftIcon className="w-6 h-6 text-[#F25822]" />,
    nextArrow: <ArrowRightIcon className="w-6 h-6 rotate-180 text-[#F25822]" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const handleClose = () => {
    setIsPopupOpen(false);
  };

  // function setSelectedClass(classItem: { title: string; teacher: string; time: string; image: string; joinNow: boolean; }) {
  //   throw new Error("Function not implemented.");
  // }

  // function setIsPopupOpen(arg0: boolean) {
  //   throw new Error("Function not implemented.");
  // }

  return (
    <>
      <section className="flex flex-col w-full items-start gap-6 pt-6 pb-0 px-5 md:px-16">
        {/* Daily Activities and Reading Journal Row */}
        <div className="flex flex-col md:flex-row w-full items-center gap-6">
          {/* Daily Activities Card */}
          <Card className="flex flex-col w-full md:w-[30%] items-start gap-4 p-4 bg-white rounded-xl shadow-none border-none">
            <div className="flex h-12 items-center justify-end gap-2.5 relative self-stretch w-full border-b border-[#c3c3c3]">
              <div className="flex items-center justify-end gap-2 relative flex-1 self-stretch">
                <div className="relative w-fit [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                  פעילויות יומיות
                </div>
                <FlagIcon className="w-5 h-5" />
              </div>
            </div>

            <CardContent className="flex flex-col items-start gap-6 p-0 w-full">
              <div className="flex items-start justify-center w-full">
                <div className="relative flex-1">
                  <div className="relative w-[179px] h-[179px]">
                    <div className="relative w-[181px] h-[180px] -left-px">
                      <DailyActivityprogressbig />
                      <div className="absolute top-[50%]  left-[50%] -translate-x-1/2 -translate-y-1/2">
                        <DailyActivityprogresssmall />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3 flex-1">
                  <div className="flex items-center justify-center gap-2 px-3 py-0 w-full h-20 border-r-4 border-[#ef4e28]">
                    <div className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#010527] text-base text-left tracking-[-0.28px] leading-5 [direction:rtl]">
                      פעילויות יומיות שהושלמו
                    </div>
                    <div className="w-fit [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl text-center tracking-[-0.28px] leading-7 whitespace-nowrap">
                      {dailyActivities.dailyCompleted}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 px-3 py-0 w-full h-20 border-r-4 border-[#4659f7]">
                    <div className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#010527] text-base text-left tracking-[-0.28px] leading-5 [direction:rtl]">
                      פעילויות יומן שהושלמו
                    </div>
                    <div className="w-fit [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl text-center tracking-[-0.28px] leading-7 whitespace-nowrap">
                      {dailyActivities.journalCompleted}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-16 items-center justify-between pt-1 pb-0 px-0 w-full border-t border-[#c1c1c1] flex">
                <div className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#010527] text-base text-left tracking-[-0.28px] leading-5 whitespace-nowrap [direction:rtl]">
                  פעילויות יומיות שהושלמו
                </div>
                <div className="w-fit [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl text-center tracking-[-0.28px] leading-7 whitespace-nowrap">
                  {dailyActivities.totalHours}
                </div>
              </div>
            </CardContent>
          </Card>


         

          {/* Reading Journal Card */}
          <Card className="flex-col w-full md:w-[70%] items-start gap-4 p-4 bg-white rounded-xl shadow-none border-none">
            <CardContent className="flex flex-col items-end gap-4 pt-2.5 pb-3.5 px-2.5 w-full">
              <div className="flex items-start justify-between w-full">
                <div className="inline-flex items-start gap-2.5">
                  {/* <div className="inline-flex items-center gap-2.5">
                    <ArrowLeftIcon className="w-6 h-6 text-[#F25822]" />
                  </div> */}
                  {/* <div className="inline-flex items-center gap-2.5">
                    <ArrowLeftIcon className="w-6 h-6 rotate-180 text-[#F25822]" />
                  </div> */}
                </div>
                <div className="[font-family:'Secular_One',Helvetica] font-normal text-xl leading-5 w-fit mt-[-1.00px] text-[#010527] tracking-[0] whitespace-nowrap [direction:rtl]">
                  יומן קריאה
                </div>
              </div>

              <div className="w-full">
                <Slider {...sliderSettings}>
                  {readingJournalItems.map((item, index) => (
                    <div key={index} className="px-1">
                      <Card
                        className="flex flex-col items-end justify-between p-3 flex-1 bg-white shadow-none rounded-xl border border-solid border-[#d9d9d9]"
                      >
                        <CardContent className="p-0 w-full">
                          <div className="flex items-center justify-center gap-3 w-full">
                            <div className="inline-flex flex-col items-center gap-1">
                              <div className="inline-flex items-center gap-1">
                                <StarIcon className="w-6 h-6" />
                              </div>
                              <div className="w-fit [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                                {item.stars}
                              </div>
                            </div>
                            <div className="flex items-start justify-end gap-1 flex-1">
                              <div className="inline-flex flex-col items-end gap-1">
                                <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-base tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                  {item.title}
                                </div>
                                <div className="inline-flex items-start justify-end gap-2.5">
                                  <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                    {item.expiry}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between w-full mt-28">
                            <div className="inline-flex items-center gap-2.5 p-2.5 bg-[#ef4e281a] rounded-[100px]">
                              <ArrowLeftIcon className="w-6 h-6 text-[#F25822]" />
                            </div>

                            <div className="">
                              <CircularProgress />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </Slider>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Classes Section */}
        <div className="flex flex-col items-end justify-center w-full gap-2.5">
          <div className="flex w-full md:w-[899px] items-center justify-end gap-2.5 px-0 py-2.5">
            <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xl text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
              השיעורים הבאים
            </div>
          </div>

          <div className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full">
            {upcomingClasses.map((classItem, index) => (
              <Card
                onClick={() => {
                  // setSelectedClass(classItem);
                  setIsPopupOpen(true);
                }}
                key={index}
                className="flex flex-col items-end justify-center cursor-pointer gap-3 p-3 flex-1 min-w-[250px] md:min-w-0 bg-white rounded-xl border border-solid border-[#e1e1e1]"
              >
                <CardContent className="p-0 w-full">
                  <div className="flex flex-col h-[168px] items-start gap-[15.27px] w-full">
                    <div className="flex flex-col items-start gap-[6.36px] w-full">
                      <img
                        className="w-full h-[168px] rounded-xl object-cover"
                        alt="Unsplash"
                        src={classItem.image}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 w-full mt-3">
                    <div className="flex flex-col items-start w-full">
                      <div className="self-stretch mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                        {classItem.title}
                      </div>
                      <div className="flex items-start justify-end w-full">
                        <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                          {classItem.teacher}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start justify-between w-full">
                      <div className="inline-flex items-start gap-2.5">
                        <Button
                          onClick={() => {
                            // setSelectedClass(classItem);
                            setIsPopupOpen(true);
                          }}
                          className="w-[93px] bg-[#4659f7] rounded text-white text-sm [direction:rtl]">
                          הצטרף עכשיו
                        </Button>
                      </div>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1 px-3 py-1 rounded-[100px] border border-solid border-[#d1d1d1]"
                      >
                        <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                          {classItem.time}
                        </div>
                        <ClockIcon className="w-3.5 h-3.5 text-[#F25822]" />
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tasks and Goals Section */}
        <Card className="flex w-full h-auto md:h-[352px] shadow-none border-none items-center justify-around gap-2.5 rounded-xl">
          <CardContent className="flex-col items-start gap-4 p-4 flex-1 bg-white w-full">
            <div className="flex flex-col items-end gap-4 pt-2.5 pb-3.5 px-2.5 w-full">
              <div className="flex items-start justify-between w-full">
                <div className="inline-flex items-start gap-2.5">
                  <div className="inline-flex items-center gap-2.5">
                    <ArrowLeftIcon className="w-6 h-6 text-[#F25822]" />
                  </div>
                  <div className="inline-flex items-center gap-2.5">
                    <ArrowLeftIcon className="w-6 h-6 rotate-180 text-[#F25822]" />
                  </div>
                </div>
                <div className="[font-family:'Inter',Helvetica] font-medium text-xl leading-5 w-fit mt-[-1.00px] text-[#010527] tracking-[0] whitespace-nowrap [direction:rtl]">
                  מטלות ויעדים שאולי יתאימו לך
                </div>
              </div>

              <div className="flex flex-wrap md:flex-nowrap items-start gap-4 w-full">
                {tasksAndGoals.slice(0, 2).map((task, index) => (
                  <Card
                    key={index}
                    className="flex flex-col items-start gap-2 p-3 flex-1 min-w-[250px] md:min-w-0 bg-white rounded-xl border border-solid border-[#c3c3c3]"
                  >
                    <CardContent className="p-0 w-full">
                      <div className="flex-col items-end justify-center gap-5 w-full">
                        <div className="flex items-start justify-center gap-3 w-full">
                          <div className="flex flex-col items-start gap-2 flex-1">
                            <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xl tracking-[0] leading-6 [direction:rtl]">
                              {task.title}
                            </div>
                            <div className="self-stretch h-4 [font-family:'Inter',Helvetica] font-normal text-[#6d6d6d] text-sm tracking-[0] leading-[14px] whitespace-nowrap [direction:rtl]">
                              {task.completion}
                            </div>
                          </div>
                          <div className="flex flex-col w-12 h-12 items-center justify-center gap-2.5 p-2 bg-[#4659f7] rounded-xl">
                            <div className="w-fit [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-2xl tracking-[0] leading-6 whitespace-nowrap">
                              M
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex flex-col items-end justify-end gap-2.5 mt-5">
                          <div className="flex w-[214px] items-center justify-center gap-2.5 px-0 py-1">
                            <div className="inline-flex items-center justify-center gap-2.5 bg-[#fadb391a] rounded">
                              <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1ca47e] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                {task.completionTime}
                              </div>
                            </div>
                            <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                              {task.completionTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex flex-wrap md:flex-nowrap items-start gap-4 w-full">
                {tasksAndGoals.slice(2, 4).map((task, index) => (
                  <Card
                    key={index}
                    className="flex flex-col items-start gap-2 p-3 flex-1 min-w-[250px] md:min-w-0 bg-white rounded-xl border border-solid border-[#c3c3c3]"
                  >
                    <CardContent className="p-0 w-full">
                      <div className="flex-col items-end justify-center gap-5 w-full">
                        <div className="flex items-start justify-center gap-3 w-full">
                          <div className="flex flex-col items-start gap-2 flex-1">
                            <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xl tracking-[0] leading-6 [direction:rtl]">
                              {task.title}
                            </div>
                            <div className="self-stretch h-4 [font-family:'Inter',Helvetica] font-normal text-[#6d6d6d] text-sm tracking-[0] leading-[14px] whitespace-nowrap [direction:rtl]">
                              {task.completion}
                            </div>
                          </div>
                          <div className="flex flex-col w-12 h-12 items-center justify-center gap-2.5 p-2 bg-[#4659f7] rounded-xl">
                            <div className="w-fit [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-2xl tracking-[0] leading-6 whitespace-nowrap">
                              M
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex flex-col items-end justify-end gap-2.5 mt-5">
                          <div className="flex w-[214px] items-center justify-center gap-2.5 px-0 py-1">
                            <div className="inline-flex items-center justify-center gap-2.5 bg-[#fadb391a] rounded">
                              <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1ca47e] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                {task.completionTime}
                              </div>
                            </div>
                            <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                              {task.completionTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* History-Based Classes Section */}
        <div className="flex flex-col items-end justify-center w-full gap-2.5">
          <div className="flex w-full md:w-[899px] items-center justify-end gap-2.5 px-0 py-2.5">
            <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
              שיעורים המבוססים על ההיסטוריה שלך
            </div>
          </div>

          <div className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full mb-10">
            {historyBasedClasses.map((classItem, index) => (
              <Card
                key={index}
                onClick={() => {
                  // setSelectedClass(classItem);
                  setIsPopupOpen(true);
                }}
                className="flex flex-col cursor-pointer items-end justify-center gap-3 p-3 flex-1 min-w-[250px] md:min-w-0 bg-white rounded-xl border border-solid border-[#e1e1e1]"
              >
                <CardContent className="p-0 w-full">
                  <div className="flex flex-col h-[168px] items-start gap-[15.27px] w-full">
                    <div className="flex flex-col items-start gap-[6.36px] w-full">
                      <img
                        className="w-full h-[168px] object-cover rounded-xl"
                        alt="Unsplash"
                        src={classItem.image}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 pt-0 pb-3 px-0 w-full">
                    <div className="flex flex-col items-start w-full">
                      <div className="self-stretch mt-[-1.00px] pt-3 [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                        {classItem.title}
                      </div>
                      <div className="flex items-start justify-end w-full">
                        <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                          {classItem.teacher}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start justify-between w-full mt-2">
                      <div className="inline-flex items-start gap-2.5">
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            // setSelectedClass(classItem);
                            setIsPopupOpen(true);
                          }}
                          className="w-[93px] bg-[#4659f7] rounded text-white text-sm [direction:rtl]">
                          הצטרף עכשיו
                        </Button>
                      </div>
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1 px-3 py-1 rounded-[100px] border border-solid border-[#d1d1d1]"
                      >
                        <div className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                          {classItem.time}
                        </div>
                        <ClockIcon className="w-3.5 h-3.5 text-[#F25822]" />
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <Dialog.Root open={popupOpen} onOpenChange={handleClose}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1D1D1D99] backdrop-blur-sm" />
          <Dialog.Content className="fixed z-50 top-1/2 left-1/2 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#FFF9EA] p-6 focus:outline-none">

            {/* <Dialog.Close className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
                <X size={20} />
              </Dialog.Close> */}


            <img
              src="/video-popup.jpg"
              alt=""
              className="w-full h-48 object-cover rounded-xl"
            />


            <div className="mt-4 font-normal text-[32px] [font-family:'Secular_One',Helvetica] text-center">
              ברוכה הבאה יעל!  <br />
              בואי נתחיל עם שיעור ניסיון קצר
            </div>

            <div className="mt-3 text-sm text-right flex justify-center outline-none border-none">

              <button
                onClick={() => navigate("/lesson")}
                className="mt-4 w-80 bg-[#4659f7] text-white py-3 text-[20px] rounded-[20px]">
                התחל
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>


    </>
  );
};
