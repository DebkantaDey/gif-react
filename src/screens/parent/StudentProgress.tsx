import React from "react";
import { Card } from "../../components/ui/card";
import { CardHeader } from "../../components/ui/card";
import { CardContent } from "../../components/ui/card";
import { CalendarIcon } from "lucide-react";
import { ChartPieIcon } from "lucide-react";
import { ChevronDownIcon } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "../../components/ui/select";
import SummeryProgress from "./SummeryProgress";
import RecomendedLesson from "./RecomendedLesson";
export default function StudentProgress(): JSX.Element {
  const dailyStreakData = [
    { day: "יום ב׳", count: 0, active: false },
    { day: "יום א׳", count: 0, active: false },
    { day: "יום ש׳", count: 0, active: false },
    { day: "יום ו׳", count: 0, active: false },
    { day: "יום ה׳", count: 0, active: false },
    { day: "יום ד׳", count: 0, active: false },
    { day: "יום ג׳", count: 1, active: true },
    { day: "יום ב׳", count: 0, active: true },
    { day: "יום א׳", count: 3, active: true },
  ];

  // Learning progress data
  const learningProgressData = [
    {
      title: "לא הושלמו",
      count: "20",
      bgColor: "bg-[#edecfe]",
      icon: "/parent/Group 1597885077 (1).svg",
    },
    {
      title: "לרמה הבאה",
      count: "02",
      bgColor: "bg-[#fefbeb]",
      icon: "/parent/Group 1597885077.svg",
    },
    {
      title: "נקבעו",
      count: "09",
      bgColor: "bg-[#fde5eb]",
      icon: "/parent/Group 1597885079.svg",
    },
    {
      title: "הושלמו",
      count: "05",
      bgColor: "bg-[#fdede9]",
      icon: "/solar-rocket-outline.svg",
    },
  ];

  // Performance graph data
  const performanceData = [
    {
      subject: "מתמטיקה (צריך תרגול)",
      percentage: "44%",
      color: "bg-secondarypurple-400",
    },
    {
      subject: "אנגלית (מעולה)",
      percentage: "00%",
      color: "bg-primaryblue-600",
    },
    { subject: "קריאה", percentage: "00%", color: "bg-secondaryorange-400" },
    { subject: "הבנת הנקרא", percentage: "00%", color: "bg-[#ff6353]" },
  ];

  // Strengths data
  const strengthsData = Array(5).fill({
    text: "✅ מתמטיקה (כפל) – 95%",
  });

  // Weaknesses data
  const weaknessesData = Array(5).fill({
    text: "❌ מתמטיקה (שברים) – 50%",
  });
  return (
    <div className="w-full min-h-screen bg-white px-4 md:px-6 lg:px-8 py-6">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Top Cards Section */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Daily Streak Card */}
          <Card className="w-full lg:w-1/2 border-[#e1e1e1] pb-6">
            <CardHeader className="pt-3 pb-2 px-4">
              <div className="flex items-center justify-end gap-2">
                <span className="font-['Secular_One'] text-[#010527] text-base md:text-lg [direction:rtl]">
                  רצף התמדה יומיומי
                </span>
                <CalendarIcon className="w-5 h-5" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-2 px-4">
                {dailyStreakData.map((day, index) => (
                  <div
                    key={index}
                    className={`flex flex-col h-[100px] md:h-[114px] items-center justify-center gap-2 p-2 rounded-lg ${
                      day.active
                        ? "[background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                        : "bg-[#ef4e281a]"
                    }`}
                  >
                    <img
                      className="w-6 md:w-[29.89px] h-6 md:h-[29.89px]"
                      alt="Vibe"
                      src="/parent/vibe--vibe-.svg"
                    />
                    <div className="flex flex-col items-center gap-1 w-full">
                      <span
                        className={`text-xs md:text-sm text-center [direction:rtl] ${
                          day.active ? "text-white" : "text-[#010527]"
                        }`}
                      >
                        {day.day}
                      </span>
                      <span
                        className={`text-lg md:text-xl font-['Secular_One'] text-center ${
                          day.active ? "text-white" : "text-[#010527]"
                        }`}
                      >
                        {day.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Learning Progress Card */}
          <Card className="w-full lg:w-1/2 border-[#e1e1e1]">
            <CardHeader className="pt-3 pb-2 px-4">
              <div className="flex items-center justify-end gap-2">
                <span className="font-['Secular_One'] text-[#010527] text-base md:text-lg [direction:rtl]">
                  התקדמות הלמידה
                </span>
                <ChartPieIcon className="w-5 h-5" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4">
                {learningProgressData.map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col h-[120px] md:h-[146px] items-center justify-center gap-3 p-3 ${item.bgColor} rounded-lg`}
                  >
                    <div className="w-10 md:w-[46px] h-10 md:h-[46px] bg-white rounded-full flex items-center justify-center">
                      <img
                        className="w-5 md:w-6 h-5 md:h-6"
                        alt={item.title}
                        src={item.icon}
                      />
                    </div>
                    <span className="font-['Secular_One'] text-[#1d1d1d] text-2xl md:text-[28px] text-center">
                      {item.count}
                    </span>
                    <span className="text-sm md:text-base text-center [direction:rtl]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Section */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Performance Graph Card */}
          <Card className="w-full lg:w-1/2 border-[#d2d5da]">
            <CardContent className="p-4 space-y-4">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Select defaultValue="7days">
                  <SelectTrigger className="w-full sm:w-[168px] h-[42px] rounded-xl border-[#1d1d1d]">
                    <div className="flex items-center gap-2 [direction:rtl]">
                      <span className="font-['Inter',Helvetica] font-normal text-[#1d1d1d] text-sm leading-5 whitespace-nowrap">
                        7 ימים אחרונים
                      </span>
                      <ChevronDownIcon className="w-6 h-6" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">7 ימים אחרונים</SelectItem>
                    <SelectItem value="30days">30 ימים אחרונים</SelectItem>
                  </SelectContent>
                </Select>
                <h2 className="flex-1 font-['Secular_One'] text-lg md:text-xl [direction:rtl]">
                  גרף ביצועים מבחינת נושא
                </h2>
              </div>

              {/* Chart */}
              <div className="relative w-[180px] h-[180px] mx-auto">
                <div className="w-[180px] h-[180px]">
                  <div className="relative w-[185px] h-[185px] top-[-2px] left-[-2px]">
                    <img
                      className="absolute w-[170px] h-[88px] top-[96px] left-[12px]"
                      alt="Ellipse"
                      src="/parent/ellipse-2.svg"
                    />
                    <img
                      className="absolute w-[56px] h-[112px] top-[27px] left-0"
                      alt="Ellipse"
                      src="/parent/ellipse-6.svg"
                    />
                    <img
                      className="absolute w-[67px] h-[56px] top-0 left-[27px]"
                      alt="Ellipse"
                      src="/parent/ellipse-7.svg"
                    />
                    <img
                      className="absolute w-[93px] h-[102px] top-0 left-[90px]"
                      alt="Ellipse"
                      src="/parent/ellipse-5.svg"
                    />
                  </div>
                </div>
              </div>

              {/* Performance List */}
              <div className="space-y-3">
                {performanceData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="font-body-text-medium-medium font-[number:var(--body-text-medium-medium-font-weight)] text-primarybaseblack text-[length:var(--body-text-medium-medium-font-size)] tracking-[var(--body-text-medium-medium-letter-spacing)] leading-[var(--body-text-medium-medium-line-height)] whitespace-nowrap">
                      {item.percentage}
                    </div>
                    <div className="inline-flex items-center gap-3">
                      <div className="mt-[-1.00px] font-body-text-medium-medium font-[number:var(--body-text-medium-medium-font-weight)] text-primarygray-600 text-[length:var(--body-text-medium-medium-font-size)] text-left tracking-[var(--body-text-medium-medium-letter-spacing)] leading-[var(--body-text-medium-medium-line-height)] whitespace-nowrap [direction:rtl]">
                        {item.subject}
                      </div>
                      <div
                        className={`${item.color} w-4 h-4 rounded-[100px]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths and Weaknesses */}
          <div className="flex flex-col sm:flex-row lg:w-1/2 gap-4">
            {/* Strengths column */}
            <Card className="flex-1 h-full rounded-none border-[#cbcbcb]">
              <CardHeader className="p-3 bg-[#4659f7]">
                <h3 className="flex-1 mt-[-1.00px] font-['Secular_One',Helvetica] text-base leading-6 font-normal text-white text-center [direction:rtl]">
                  🟢 חוזקות (ביצועים טובים)
                </h3>
              </CardHeader>
              <CardContent className="p-0">
                {strengthsData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-2 p-3 border-b border-[#c1c1c1]"
                  >
                    <span className="font-['Inter',Helvetica] font-normal text-black text-base leading-5 whitespace-nowrap [direction:rtl] py-2">
                      {item.text}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weaknesses column */}
            <Card className="flex-1 h-full rounded-none border-[#cbcbcb] -ml-px">
              <CardHeader className="p-3 bg-[#4659f7] border-l border-white">
                <h3 className="flex-1 mt-[-1.00px] font-['Secular_One',Helvetica] text-base leading-6 font-normal text-white text-center [direction:rtl]">
                  🔴 חולשות (צריך שיפור)
                </h3>
              </CardHeader>
              <CardContent className="p-0">
                {weaknessesData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-2 p-3 border-b border-[#c1c1c1]"
                  >
                    <span className="font-['Inter',Helvetica] font-normal text-black text-base leading-5 whitespace-nowrap [direction:rtl] py-2">
                      {item.text}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Summary and Recommended Sections */}
        <div className="space-y-6">
          <SummeryProgress />
          <RecomendedLesson />
        </div>
      </div>
    </div>
  );
}
