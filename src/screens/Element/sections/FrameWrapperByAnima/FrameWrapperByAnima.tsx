import { BarChart3Icon, CalendarIcon, TrophyIcon } from "lucide-react";
import React from "react";
import { Card, CardContent, CardHeader } from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";

export const FrameWrapperByAnima = (): JSX.Element => {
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

  return (
    <div className="flex flex-col items-start gap-6 w-full">
      <div className="flex flex-col w-full items-start gap-6 px-16 py-4 relative bg-[#fadb391a] overflow-hidden">
        {/* Header with greeting and user info */}
        <div className="flex flex-col items-end justify-center gap-2 relative w-full">
          <div className="inline-flex items-center gap-2.5 relative">
            <div className="relative w-fit font-medium text-[#010527] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
              בוקר טוב
            </div>
            <img
              className="relative w-[26px] h-[26px]"
              alt="Noto sun"
              src="/noto-sun.svg"
            />
          </div>

          <div className="flex items-center justify-end gap-2 relative w-full">
            <div className="inline-flex items-center justify-center gap-1 relative">
              <div className="w-fit font-medium text-2xl tracking-[0] leading-5 whitespace-nowrap relative text-[#010527]">
                20
              </div>
              <div className="inline-flex items-center gap-1 relative">
                <img className="relative w-6 h-6" alt="Star" src="/star.svg" />
              </div>
            </div>
            <div className="[font-family:'Secular_One',Helvetica] font-normal text-[32px] leading-9 relative w-fit mt-[-1.00px] text-[#010527] tracking-[0] whitespace-nowrap [direction:rtl]">
              יעל בן ארי
            </div>
          </div>

          <img
            className="absolute w-[78px] h-[63px] top-[-11px] left-[-57px]"
            alt="Vector"
            src="/vector-2.svg"
          />
        </div>

        {/* Main content with two cards */}
        <div className="flex items-start gap-2.5 relative w-full">
          {/* Daily Streak Card */}
          <Card className="flex flex-col items-start gap-3 px-4 py-0 relative flex-1 bg-white shadow-none rounded-xl border-none">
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
              <div className="items-center justify-center gap-2.5 flex-[0_0_auto] border-b [border-bottom-style:solid] border-[#f3f3f3] flex flex-col relative w-full">
                <div className="items-start gap-1 flex-[0_0_auto] border-b [border-bottom-style:solid] border-[#f3f3f3] flex flex-col relative w-full">
                  <div className="items-center justify-center gap-3 px-3 py-1 w-full flex">
                    {dailyStreakData.map((item, index) => (
                      <div
                        key={index}
                        className={`flex-col h-[114px] items-center justify-center gap-2.5 p-2 flex-1 grow flex relative ${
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
                </div>

                <div className="flex w-[853px] h-7 items-center justify-center gap-1 px-2 py-2.5 relative ml-[-5.00px] mr-[-5.00px] bg-[#eeedfe] rounded-lg">
                  <div className="relative w-fit mt-[-5.00px] mb-[-3.00px]  font-normal text-[#010527] text-sm text-left tracking-[-0.28px] leading-4 whitespace-nowrap [direction:rtl]">
                    מעולה! את בדרך להשלים את המטרות שלך
                  </div>
                  <img
                    className="relative w-4 h-4 mt-[-4.00px] mb-[-4.00px]"
                    alt="Noto confetti ball"
                    src="/noto-confetti-ball.svg"
                  />
                </div>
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
          <Card className="flex flex-col items-start gap-3 relative flex-1 grow bg-white border-none shadow-none rounded-xl">
            <CardHeader className="flex flex-col items-end pt-3 pb-2 px-0 w-full">
              <div className="items-start justify-around gap-2.5 px-3 py-0 w-full flex">
                <div className="flex items-center justify-end gap-2 relative flex-1">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                    התקדמות הלמידה שלך
                  </div>
                  <img src="/chart.svg" alt="" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0 w-full">
              <div className="h-40 items-start gap-1 border-b [border-bottom-style:solid] border-[#f3f3f3] flex flex-col relative w-full">
                <div className="h-[148px] items-center justify-center gap-2 px-4 py-1 w-full flex">
                  {learningProgressData.map((item, index) => (
                    <div
                      key={index}
                      className={`flex flex-col items-center justify-center gap-1 p-2 relative flex-1 grow mt-[-1.50px] mb-[-1.50px] ${item.bgColor} rounded-lg`}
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
    </div>
  );
};
