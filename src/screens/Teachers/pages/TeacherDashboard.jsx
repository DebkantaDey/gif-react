import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserDetails } from '../../../store/module/auth/authSlice'
import TeacherHeader from '../../../components/ui/TeacherHeader'
import { Card, CardContent, CardHeader } from '../../../components/ui/card'
import { Progress } from '../../../components/ui/progress'
import { Button } from '../../../components/ui/button'
import { Avatar } from '../../../components/ui/avatar'
import { Badge } from '../../../components/ui/badge'
import { BarChart3Icon, Edit3Icon } from 'lucide-react'
import ScheduleLesson from '../../component/teacher/ScheduleLesson'
import LessonRequest from '../../component/teacher/LessonRequest'
import LatestStudents from '../../component/teacher/LatestStudents'

function TeacherDashboard() {
  const dispatch = useDispatch();
  const { userDetails, authLoading } = useSelector((state) => state.auth);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken && !userDetails) {
      dispatch(fetchUserDetails(accessToken));
    }
  }, [dispatch, userDetails]);

  const dailyStreakData = [
    { day: "א", count: "3", active: true },
    { day: "ב", count: "4", active: true },
    { day: "ג", count: "5", active: false },
    { day: "ד", count: "6", active: false },
    { day: "ה", count: "7", active: false },
    { day: "ו", count: "8", active: false },
    { day: "ש", count: "9", active: false },
  ];

   // Today's schedule lessons data
  // Lesson requests data
  // Update the lessonRequests data structure

  // Latest students data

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

  // Data for statistics cards
  const statsCards = [
    {
      id: 1,
      value: "4,530₪",
      label: "הכנסות החודש",
      bgColor: "bg-[#ea00371a]",
      icon: "/layer-1-5.svg",
      valueFont: "font-normal",
      labelFont: "font-normal",
    },
    {
      id: 2,
      value: "4.8",
      label: "הדירוג שלך",
      bgColor: "bg-[#f1d9321a]",
      icon: "/layer-1-7.svg",
      valueFont: "font-normal",
      labelFont: "font-normal",
    },
    {
      id: 3,
      value: "02",
      label: "שיעורים נקבעו",
      bgColor: "bg-[#ef4e281a]",
      icon: "/layer-1-4.svg",
      valueFont: "font-semibold",
      labelFont: "font-medium",
    },
    {
      id: 4,
      value: "03",
      label: "שיעורים הושלמו",
      bgColor: "bg-[#4e43f51a]",
      icon: "/layer-1-6.svg",
      valueFont: "font-normal",
      labelFont: "font-medium",
    },
  ];


  return (
    <>
  
    <div className="flex flex-col w-full items-start h-[50px] md:h-[270px] px-4 md:px-16 py-4 relative bg-[#fadb391a] overflow-hidden">
                 
    
            {/* Decorative elements */}
            <img
              className="absolute w-[84px] h-[79px] top-[297px] left-[1854px]"
              alt="Vector"
              src="/vector-1.svg"
            />
    
            <div className="absolute w-[73px] h-[82px] top-8 left-[184px]">
              <div className="relative w-[62px] h-[42px] top-5 left-[5px] bg-[url(/group-2.png)] bg-[100%_100%]">
                <img
                  className="absolute w-[9px] h-[7px] top-6 left-[13px]"
                  alt="Group"
                  src="/group-3.png"
                />
              </div>
            </div>
    
            <img
              className="absolute w-[55px] h-[70px] top-[282px] left-[11px]"
              alt="Music"
              src="/music-1.svg"
            />
    
            <img
              className="absolute w-[59px] h-[81px] top-[122px] left-[9px]"
              alt="Arrow"
              src="/arrow-1.svg"
            />
    </div>

    <div className="px-4 md:px-16 w-full md:absolute md:top-[130px] ">
          <div className="flex flex-col items-start gap-4">
        <Card className="w-full border-0 shadow-none rounded-[20px_20px_0px_0px] bg-white">
          <CardContent className="flex flex-col items-start gap-6 p-5">
            <div className="md:flex items-center justify-end md:justify-between md:gap-[70px] w-full">
              <div className="flex items-center justify-end gap-[9px]">
                <Button
                  variant="outline"
                  className="w-[168px] gap-1 rounded-[62px] border-[#4659f7] text-[#4659f7] [direction:rtl]"
                >
                  <span className="font-medium text-sm">עדכן זמינות</span>
                  <Edit3Icon className="w-6 h-6" />
                </Button>
              </div>

              <div className="flex flex-col items-start gap-2 flex-1 self-stretch">
                <div className="flex flex-col items-end w-full">
                  <div className="flex items-center justify-end gap-3">
                    <div className="flex h-[45px] items-center gap-2.5 px-0 py-2.5">
                      <div className="mt-[-0.50px] font-normal text-[#505050] text-xl tracking-[-0.28px] leading-6 whitespace-nowrap">
                        {""}
                      </div>

                      <img
                        className="flex-[0_0_auto] mt-[-4.50px] mb-[-4.50px]"
                        alt="Mdi badge"
                        src="/mdi-badge.svg"
                      />
                    </div>

                    <div className="self-stretch  mt-3 md:mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-black text-[20px] md:text-[32px] text-left tracking-[-0.28px] leading-9 [direction:rtl]">
                      {authLoading ? (
                        <span>Loading...</span>
                      ) : (
                        `ברוכה הבאה ${userDetails?.name || ''}!`
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end w-full">
                  <div className="mt-[-1.00px] mr-[-1.00px] font-normal text-[#505050] text-xl tracking-[-0.28px] leading-6 whitespace-nowrap">
                    {""}
                  </div>
                </div>
              </div>
            </div>

            <Card className="w-full rounded-xl border border-solid border-[#e1e1e1]">
              <CardContent className="p-0">
                <div className="flex flex-col items-start pt-3 pb-2 w-full">
                  <div className="flex items-start gap-2.5 px-3 py-0 w-full">
                    <div className="flex items-center gap-2 flex-1 self-stretch">
                      <BarChart3Icon className="w-5 h-5" />
                      <div className="font-normal text-[#010527] text-base leading-4 whitespace-nowrap [direction:rtl]">
                        ההתקדמות שלך
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1 pt-0 pb-2 w-full border-b border-[#f3f3f3]">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-3 py-1 w-full">
                    {statsCards.map((card) => (
                      <div
                        key={card.id}
                        className={`flex flex-col items-center justify-center gap-1 p-2 flex-1 mt-[-3.50px] mb-[-3.50px] ${card.bgColor} rounded-lg`}
                      >
                        <div className="flex flex-col items-center gap-1 w-full">
                          <div className="flex w-[46px] h-[46px] items-center justify-center gap-[10.95px] px-[3.29px] py-[4.38px] bg-white rounded-[109.52px]">
                            {card.id === 4 ? (
                              <div className="relative w-6 h-6">
                                <div className="relative h-6 -top-0.5">
                                  <img
                                    className="absolute w-6 h-[22px] top-0.5 left-0"
                                    alt="Layer"
                                    src={card.icon}
                                  />
                                </div>
                              </div>
                            ) : (
                              <img
                                className={`${card.id === 2 || card.id === 3 ? "w-[25.3px]" : "w-[18px]"} h-6`}
                                alt="Layer"
                                src={card.icon}
                              />
                            )}
                          </div>

                          <div
                            className={`[font-family:${card.id === 3 ? "'Inter'" : "'Secular_One'"},Helvetica] ${card.valueFont} leading-[53px] text-[#010527] text-[42px] text-center tracking-[-0.28px]`}
                          >
                            {card.value}
                          </div>
                        </div>

                        <div
                          className={`[font-family:'Inter',Helvetica] ${card.labelFont} text-[#010527] text-base text-center leading-5 tracking-[-0.28px] [direction:rtl]`}
                        >
                          {card.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
    </div>
    </div>

   
    <div className="bg-[#F6F7FF] w-full pt-0 md:pt-24">
    {/* Today's Schedule Lessons Section */}
      <div className="flex items-start relative pt-8 self-stretch w-full ">
        <div className="items-start gap-1 px-4 md:px-16 py-2 flex-1 grow flex flex-col relative bg-white mt-5">
          <header className="items-start gap-2.5 self-stretch w-full flex relative">
            <div className="inline-flex items-center justify-end gap-2.5 px-0 py-2 relative flex-[0_0_auto]">
              <span className="relative w-fit [font-family:'Inter',Helvetica] font-medium text-[#b4b4b4] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                ראה הכל
              </span>
            </div>

            <div className="flex items-center justify-end gap-2.5 px-0 py-2 relative flex-1 grow">
              <h2 className="[font-family:'Inter',Helvetica] font-medium relative flex-1 mt-[-1.00px] text-[#010527] text-xl tracking-[0] leading-5 [direction:rtl]">
                שיעורי לוח הזמנים של היום
              </h2>
            </div>
          </header>

            <ScheduleLesson />
        </div>
      </div>

      {/* Lesson Requests Section */}
      <div className="flex items-start relative self-stretch w-full flex-[0_0_auto] bg-white">
        <div className="items-end gap-1 px-4 md:px-16 py-2 flex-1 grow flex flex-col relative">
          <header className="items-start gap-2.5 self-stretch w-full flex-[0_0_auto] flex relative">
            <div className="inline-flex items-center justify-end gap-2.5 px-0 py-2 relative flex-[0_0_auto]">
              <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#b4b4b4] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                ראה הכל
              </span>
            </div>

            <div className="flex items-center gap-2.5 px-0 py-2 relative flex-1 grow">
              <h2 className="[font-family:'Inter',Helvetica] font-medium relative flex-1 mt-[-1.00px] text-[#010527] text-xl tracking-[0] leading-5 [direction:rtl]">
                בקשות שיעורים
              </h2>
            </div>
          </header>

          {/* First row of lesson requests */}
          

          {/* Second row of lesson requests */}
          

          {/* Third row of lesson requests */}
          <LessonRequest />
        </div>
      </div>

      {/* Latest Students Section */}
      <div className="flex items-start relative self-stretch w-full flex-[0_0_auto] bg-white">
        <div className="items-end gap-1 px-4 md:px-16 py-2 flex-1 grow flex flex-col relative">
          <header className="items-start gap-2.5 self-stretch w-full flex-[0_0_auto] flex relative">
            <div className="inline-flex items-center justify-end gap-2.5 px-0 py-2 relative flex-[0_0_auto]">
              <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#b4b4b4] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                ראה הכל
              </span>
            </div>

            <div className="flex items-center gap-2.5 px-0 py-2 relative flex-1 grow">
              <h2 className="[font-family:'Secular_One',Helvetica] font-normal relative flex-1 mt-[-1.00px] text-[#010527] text-xl tracking-[0] leading-5 [direction:rtl]">
                התלמידים האחרונים שלך
              </h2>
            </div>
          </header>
          <LatestStudents />
        </div>
      </div>

      </div>
    </>
  )
}

export default TeacherDashboard