import React from "react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Progress } from "../../../components/ui/progress";
import Header from "../../parent/Header";
import CircularProgress from "../../../components/ui/CircularProgressbar";
import WeeklyChallenges from "../../component/teacher/WeeklyChallenges";
import Tasks from "../../component/teacher/Tasks";
import Games from "../../component/teacher/Games";

export const DairyTask = (): JSX.Element => {
  // Weekly challenges data
  const weeklyChallenges = [
    {
      title: "סיפור חנוכה חלק א׳",
      progress: 59,
      date: "5.5.25",
      completed: false,
    },
    {
      title: "סיפור חנוכה חלק א׳",
      progress: 59,
      date: "5.5.25",
      completed: false,
    },
    {
      title: "סיפור חנוכה חלק א׳",
      progress: 100,
      date: "5.5.25",
      completed: true,
      stars: 25,
    },
  ];
  // Teacher tasks data
  const teacherTasks = [
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
    {
      title: "להשלים 20 מילים בעברית",
      successRate: "75% מהתלמידים הצליחו",
      timeToComplete: "זמן להשלמה: השבוע",
    },
  ];

  // Friends' games data
  const friendsGames = [
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
    {
      title: "הגיה מהירה",
      duration: "5 דק׳",
      image: "/unsplash-mq2xybhimkm-5.png",
    },
  ];

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col w-full px-4 md:px-16 h-auto md:h-[180px] py-4 relative bg-[#fadb391a] overflow-hidden">
        <div className="flex justify-end">
          <h3 className="text-end text-[#010527] text-xl md:text-[28px] [direction:rtl]">
            חנות מתנות
          </h3>
        </div>

        {/* Decorative elements with responsive positioning */}
        <img
          className="hidden md:block absolute w-[84px] h-[79px] top-[297px] left-[1854px]"
          alt="Vector"
          src="/vector-1.svg"
        />
        <div className="hidden md:block absolute w-[73px] h-[82px] top-8 left-[184px]">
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

      {/* Stats Card Section */}
      <div className="px-4 md:px-16 w-full absolute top-[100px] md:top-[130px]">
        <Card className="w-full bg-white">
          <CardContent className="flex flex-col items-start gap-4 p-4">
            <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
              {/* Progress Stats */}
              <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                <CircularProgress Cheight={100} Cwidth={100} />

                {/* Tasks Stats */}
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                  <div className="flex flex-col items-center justify-center gap-2 py-4 md:px-24 w-full md:w-auto border-b-4 md:border-b-0 md:border-r-4 border-[#ef4e28]">
                    <div className="text-2xl md:text-[32px] text-center">5/6</div>
                    <div className="text-lg md:text-xl text-center">משימות</div>
                  </div>

                  {/* Points Stats */}
                  <div className="flex flex-col items-center justify-center gap-2 py-4 md:px-24 w-full md:w-auto border-b-4 md:border-b-0 md:border-r-4 border-[#ef4e28]">
                    <div className="text-2xl md:text-[32px] text-center">500</div>
                    <img className="w-8 md:w-[36.63px]" alt="Star" src="/star.svg" />
                  </div>
                </div>
              </div>

              {/* Weekly Summary */}
              <div className="flex items-center justify-end gap-4 w-full md:w-auto">
                <div className="flex flex-col items-end gap-2">
                  <img className="w-10 md:w-[51px]" alt="Cup" src="/cup.svg" />
                  <div className="text-xl md:text-[28px] [direction:rtl]">
                    השבוע שלי
                  </div>
                  <div className="text-sm md:text-base [direction:rtl]">
                    אתה מתקרב ליעד שלך
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Section */}
      <section className="flex flex-col w-full items-center justify-center gap-4 pt-[250px] md:pt-20 pb-8 px-4 md:px-16 bg-[#F6F7FF]">
        {/* Weekly Challenges Section */}
        <Card className="w-full bg-white">
          <CardContent className="flex flex-col items-center p-4 gap-4">
            <h2 className="self-stretch text-lg md:text-xl [direction:rtl]">
              האתגרים השבועיים שלי
            </h2>
            <WeeklyChallenges />
          </CardContent>
        </Card>

        {/* Teacher Tasks Section */}
        <Card className="w-full bg-white">
          <CardContent className="flex flex-col items-center gap-4 p-4">
            <h2 className="self-stretch text-lg md:text-xl [direction:rtl]">
              משימות שהמורה נתן
            </h2>
            <Tasks />
          </CardContent>
        </Card>

        {/* Friends' Games Section */}
        <Card className="w-full bg-white">
          <CardContent className="flex flex-col items-center gap-4 p-4">
            <h2 className="self-stretch text-lg md:text-xl [direction:rtl]">
              משחקים שחברים שלך אהבו
            </h2>
            <Games />
          </CardContent>
        </Card>
      </section>
    </>
  );
};
