import React, { useState, useRef, useEffect } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Heart } from "lucide-react";
import SchedulePopup from "./SchedulePopup";

export default function LessonScheduling2(): JSX.Element {
  const teacherStats = [
    { value: "4.8", label: "דירוגים", count: "8" },
    { value: "122", label: "שיעורים" },
    { value: "₪120", label: "לשיעור" },
  ];

  // Teacher badges data
  const teacherBadges = [
    { label: "מורה לעברית", icon: "/simple-icons-semanticscholar.svg" },
    { label: "מורה מוסמך", icon: "/cup.svg" },
  ];

  // Teacher experience data
  const teacherExperience = [
    {
      organization: "כתב בעיתון מעריב",
      period: "2025 - 2025",
      image: "/image-588254931-2.png",
    },
    {
      organization: "מנחה חידון התנ״ך העולמי",
      period: "2025 - 2025",
      image: "/image-588254931-2.png",
    },
    {
      organization: "האקדמיה ללשון העברית",
      period: "2025 - 2025",
      image: "/image-588254931-2.png",
    },
  ];

  // Available teachers data
  const availableTeachers = [
    { image: "/unsplash-mq2xybhimkm-1.png", rating: "4.2", reviews: "8" },
    { image: "/unsplash-mq2xybhimkm-2.png", rating: "4.2", reviews: "8" },
    { image: "/unsplash-mq2xybhimkm-3.png", rating: "4.2", reviews: "8" },
    { image: "/unsplash-mq2xybhimkm-4.png", rating: "4.2", reviews: "8" },
    { image: "/unsplash-mq2xybhimkm-5.png", rating: "4.2", reviews: "8" },
    { image: "/unsplash-mq2xybhimkm-6.png", rating: "4.2", reviews: "8" },
  ];

  // For schedule popup

  const schedule = [
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"],
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"],
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"],
  ];

  const days = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"];
  const dateNumbers = [
    [6, 5, 4, 3, 2, 1],
    [1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1],
  ];

  const [isPopup, setPopup] = useState(false);
  const togglePopup = () => setPopup(!isPopup);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setPopup(false);
      }
    };

    if (isPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPopup]);

  return (
    <div className="w-full min-h-screen bg-white px-4 lg:px-8">
      <section className="max-w-[1440px] mx-auto py-6 lg:py-10">
        <div className="flex flex-col gap-8">
          {/* Main content area */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Teacher Profile Section */}
            <div className="w-full lg:w-3/4 order-2 lg:order-1">
              <div className="flex flex-col gap-6">
                {/* Teacher Header */}
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <img
                    className="w-32 h-32 lg:w-40 lg:h-40 object-cover rounded-full border-4 border-yellow-400 order-1 md:order-2"
                    alt="Teacher"
                    src="/unsplash-sjvdxw0azqw.png"
                  />

                  <div className="flex flex-col items-center md:items-end gap-4 flex-1 order-2 md:order-1">
                    <div className="text-center md:text-right">
                      <h1 className="text-2xl lg:text-4xl font-normal mb-2 [direction:rtl]">
                        אבשלום קור
                      </h1>
                      <p className="text-lg lg:text-xl text-[#1d1d1d] [direction:rtl]">
                        5 שנים ב-Gif
                      </p>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap justify-center md:justify-end gap-3">
                      {teacherBadges.map((badge, index) => (
                        <Badge
                          key={index}
                          className="flex items-center justify-center gap-2 px-3 py-1.5 bg-[#fadb391a] rounded-xl"
                          onClick={() =>
                            badge.label === "מורה לעברית" && setPopup(true)
                          }
                        >
                          <span className="text-sm lg:text-base [direction:rtl]">
                            {badge.label}
                          </span>
                          <img
                            className="w-5 h-5"
                            alt={badge.label}
                            src={badge.icon}
                          />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* About Teacher */}
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-normal text-[#1d1d1d] [direction:rtl]">
                    קצת על המורה
                  </h2>
                  <p className="text-sm lg:text-base leading-relaxed text-black [direction:rtl]">
                    שמי אבשלום קור, ואני חוקר ומרצה בתחום הלשון העברית, אוהב
                    מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי
                    בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה
                    העברית. במהלך השנים זכיתי להסביר על מילים, ביטויים
                    וחידושי לשון בתוכניות רדיו וטלוויזיה, שם אני מביא את
                    השפה העברית אל הקהל הרחב בגישה נעימה וידידותית. לצד זאת,
                    שימשתי יועץ לשוני לגופי תקשורת, חיברתי ספרים ומילונים,
                    ולקחתי חלק במפעלים שונים לקידום השפה העברית בישראל, מתוך
                    אמונה ששפתנו היפה היא אוצר שיש לשמר ולטפח.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 justify-center md:justify-end">
                  <Button className="w-full sm:w-auto px-6 py-3 bg-[#4659f7] rounded-full">
                    <img className="w-5 h-5 ml-2" alt="Gallery" src="/gallery.svg" />
                    תעודה
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto px-6 py-3 bg-[#4659f733] rounded-full border-none"
                  >
                    <img className="w-5 h-5 ml-2" alt="Gallery" src="/gallery.svg" />
                    ביקורות
                  </Button>
                </div>

                {/* Experience Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {teacherExperience.map((exp, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-end gap-3 p-4 bg-white rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-end">
                          <span className="text-base font-normal [direction:rtl]">
                            {exp.organization}
                          </span>
                          <span className="text-sm text-gray-600">
                            {exp.period}
                          </span>
                        </div>
                        <img
                          className="w-12 h-12 object-cover rounded"
                          alt="Organization"
                          src={exp.image}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="w-full lg:w-1/4 order-1 lg:order-2">
              <Card className="bg-[#fadb391a] border-none relative">
                <div className="absolute -top-5 -right-5 w-10 h-10 rounded-full border-2 border-gray-400 flex justify-center items-center bg-white">
                  <Heart className="text-gray-800 w-6 h-6" />
                </div>
                <CardContent className="p-4">
                  <div className="flex flex-col items-start gap-8 rounded-xl relative">
                    <div className="flex flex-col items-start gap-6 w-full">
                      <div className="gap-2.5 flex flex-col items-start w-full relative">
                        <img
                          className="w-full h-[264px] object-cover rounded-xl"
                          alt="Unsplash"
                          src="/unsplash-mq2xybhimkm.png"
                        />
                        <div
                          className="absolute w-[78px] h-[78px] top-[50%] left-[50%] m-0"
                          style={{ transform: "translate(-50%, -50%)" }}
                        >
                          <img
                            className=""
                            alt="Group"
                            src="/parent/Pause icon.svg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full">
                      {teacherStats.map((stat, index) => (
                        <div
                          key={index}
                          className="flex flex-col flex-1 items-center"
                        >
                          <div className="inline-flex items-center justify-center">
                            {index === 0 && (
                              <img
                                className="w-[22px] h-[22px]"
                                alt="Star"
                                src="/star.svg"
                              />
                            )}
                            <div className="[font-family:'Rubik',Helvetica] font-medium text-[#010527] text-[28px] tracking-[-0.28px] leading-[35px]">
                              {stat.value}
                            </div>
                          </div>
                          <div className="inline-flex justify-center gap-2.5 items-center">
                            <div className="[font-family:'Inter',Helvetica] font-medium text-[#010527] text-base tracking-[-0.28px] leading-5 [direction:rtl]">
                              {stat.count && `${stat.count} `}
                              {stat.label}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full h-[54px] bg-[#4659f7] rounded-2xl [font-family:'Secular_One',Helvetica] font-normal text-white text-xl [direction:rtl]">
                      קבע שיעור עכשיו
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Available Teachers Section */}
          <div className="mt-8">
            <h2 className="text-xl lg:text-2xl font-normal text-[#1d1d1d] mb-6 [direction:rtl]">
              מורים זמינים בתאריך שבחרת
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {availableTeachers.map((teacher, index) => (
                <Card key={index} className="bg-white rounded-xl border border-[#e1e1e1]">
                  <CardContent className="flex flex-col items-end justify-center gap-3 p-3">
                    <div className="flex flex-col h-[168px] items-start gap-[15.27px] w-full relative">
                      <div className="w-full flex-[0_0_auto]">
                        <img
                          className="w-full h-[168px] object-cover"
                          alt="Unsplash"
                          src={teacher.image}
                        />
                      </div>
                      <div className="absolute top-[133px] left-[181px] [font-family:'Secular_One',Helvetica] font-normal text-white text-xl leading-6 [direction:rtl]">
                        שם מורה
                      </div>
                    </div>

                    <div className="flex flex-col items-end pt-0 pb-3 px-3 w-full">
                      <div className="flex w-[139.84px] h-[35px] items-center justify-end gap-1">
                        <div className="flex items-center">
                          <div className="[font-family:'Inter',Helvetica] font-light text-[#010527] text-base tracking-[-0.28px] leading-5">
                            ({teacher.reviews})
                          </div>
                        </div>
                        <div className="flex items-center justify-center">
                          <div className="[font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-2xl tracking-[-0.28px] leading-[35px]">
                            {teacher.rating}
                          </div>
                          <img
                            className="w-[22px] h-[22px]"
                            alt="Star"
                            src="/star-1.svg"
                          />
                        </div>
                      </div>
                      <div className="self-stretch [font-family:'Inter',Helvetica] font-medium text-[#9e9e9e] text-sm leading-5 [direction:rtl]">
                        אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה,
                        ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Popup */}
      {isPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
          <div
            ref={popupRef}
            className="relative w-full max-w-6xl bg-white rounded-lg shadow-lg p-4 lg:p-6 max-h-[90vh] overflow-y-auto"
          >
            {/* <div className="flex justify-end">
              <button onClick={togglePopup} className="text-red-600 text-xl">
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                <button className="bg-blue-600 text-white px-4 py-1 rounded-full">
                  חודשי
                </button>
                <button className="bg-blue-100 text-white px-4 py-1 rounded-full">
                  שבועי
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-green-200 rounded"></div>
                  <span>זמין</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-gray-100 rounded"></div>
                  <span>לא זמין</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <span className="text-right font-bold">אבשלום קור</span>
                  <span className="text-sm text-gray-600">קצת על המורה</span>
                </div>
                <img
                  src="https://i.imgur.com/4M34hi2.png"
                  alt="teacher"
                  className="w-16 h-16 rounded-full border"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="border">
                    {days.map((day, idx) => (
                      <th
                        key={idx}
                        className="py-2 px-4 text-sm text-gray-700 border font-bold"
                      >
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((week, rowIdx) => (
                    <tr key={rowIdx} className="border">
                      {week.map((status, colIdx) => (
                        <td key={colIdx} className="py-10 px-2 border relative">
                          <div
                            className={
                              status === "זמין"
                                ? "bg-green-100 text-green-800 rounded-lg px-2 py-1 inline-block text-xs"
                                : "bg-gray-100 text-blue-500 rounded px-2 py-1 inline-block text-xs"
                            }
                          >
                            14:00 - 15:30
                          </div>
                          <div
                            className={`mt-1 text-sm ${
                              status === "זמין"
                                ? "text-green-800 font-bold"
                                : "text-blue-500 font-bold"
                            }`}
                          >
                            {status}
                          </div>
                          <div
                            className="rounded-full bg-blue-600 w-5 h-5 text-white absolute top-2 right-2
                        flex justify-center items-center"
                          >
                            1
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div> */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="bg-blue-600 text-white px-4 py-1 rounded-full">
                    חודשי
                  </button>
                  <button className="bg-blue-100 text-white px-4 py-1 rounded-full">
                    שבועי
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-green-200 rounded"></div>
                    <span>זמין</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-gray-100 rounded"></div>
                    <span>לא זמין</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex flex-col">
                    <span className="text-right font-bold">אבשלום קור</span>
                    <span className="text-sm text-gray-600">קצת על המורה</span>
                  </div>
                  <img
                    src="https://i.imgur.com/4M34hi2.png"
                    alt="teacher"
                    className="w-16 h-16 rounded-full border"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-center border-collapse">
                  <thead>
                    <tr className="border">
                      {days.map((day, idx) => (
                        <th
                          key={idx}
                          className="py-2 px-4 text-sm text-gray-700 border font-bold"
                        >
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {schedule.map((week, rowIdx) => (
                      <tr key={rowIdx} className="border">
                        {week.map((status, colIdx) => (
                          <td key={colIdx} className="py-10 px-2 border relative">
                            <div
                              className={
                                status === "זמין"
                                  ? "bg-green-100 text-green-800 rounded-lg px-2 py-1 inline-block text-xs"
                                  : "bg-gray-100 text-blue-500 rounded px-2 py-1 inline-block text-xs"
                              }
                            >
                              14:00 - 15:30
                            </div>
                            <div
                              className={`mt-1 text-sm ${
                                status === "זמין"
                                  ? "text-green-800 font-bold"
                                  : "text-blue-500 font-bold"
                              }`}
                            >
                              {status}
                            </div>
                            <div
                              className="rounded-full bg-blue-600 w-5 h-5 text-white absolute top-2 right-2
                        flex justify-center items-center"
                            >
                              1
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
