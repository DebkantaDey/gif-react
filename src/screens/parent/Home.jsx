import { ClockIcon } from "lucide-react";
import { Avatar } from "../../components/ui/avatar";
import { Card, CardContent } from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import { Separator } from "../../components/ui/separator";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const topNavItems = [
  { icon: "/layer-1-1.svg", text: "מעקב אחר התקדמות" },
  { icon: "/layer-1-2.svg", text: "תגמולים" },
  { icon: "/layer-1.svg", text: "היסטוריית תשלומים" },
  { icon: "/character.svg", text: "תמיכה" },
];

const secondaryNavItems = [
  { icon: "", text: "Home", active: true },
  { icon: "/gallery.svg", text: "Tracking" },
  { icon: "/gallery.svg", text: "Rewards" },
  { icon: "/gallery.svg", text: "Payments" },
];

// Child data
const childrenData = [
  {
    id: 1,
    name: "ילד 1",
    level: "שלב 4",
    progress: 59,
    stars: 30,
    image: "/img-1.png",
    stats: [
      {
        title: "לא הושלמו",
        value: "20",
        icon: "/parent/Group 1597885077 (1).svg",
        bgColor: "bg-[#fde5eb]",
      },
      {
        title: "לרמה הבאה",
        value: "02",
        icon: "/parent/Group 1597885077.svg",
        bgColor: "bg-[#fefbeb]",
      },
      {
        title: "נקבעו",
        value: "02",
        icon: "/parent/Group 1597885079.svg",
        bgColor: "bg-[#fdede9]",
      },
      {
        title: "הושלמו",
        value: "01",
        icon: "/solar-rocket-outline.svg",
        bgColor: "bg-[#edecfe]",
      },
    ],
  },
  {
    id: 2,
    name: "ילד 2",
    level: "שלב 4",
    progress: 59,
    stars: 30,
    image: "/img-1.png",
    stats: [
      {
        title: "לא הושלמו",
        value: "20",
        icon: "/parent/Group 1597885077 (1).svg",
        bgColor: "bg-[#fde5eb]",
      },
      {
        title: "לרמה הבאה",
        value: "02",
        icon: "/parent/Group 1597885077.svg",
        bgColor: "bg-[#fefbeb]",
      },
      {
        title: "נקבעו",
        value: "02",
        icon: "/parent/Group 1597885079.svg",
        bgColor: "bg-[#fdede9]",
      },
      {
        title: "הושלמו",
        value: "01",
        icon: "/solar-rocket-outline.svg",
        bgColor: "bg-[#edecfe]",
      },
    ],
  },
];

const DummyData = [
  {
    title: "לא הושלמו",
    value: "20",
    icon: "/parent/Group 1597885077 (1).svg",
    bgColor: "bg-[#fde5eb]",
  },
  {
    title: "לרמה הבאה",
    value: "02",
    icon: "/parent/Group 1597885077.svg",
    bgColor: "bg-[#fefbeb]",
  },
  {
    title: "נקבעו",
    value: "02",
    icon: "/parent/Group 1597885079.svg",
    bgColor: "bg-[#fdede9]",
  },
  {
    title: "הושלמו",
    value: "01",
    icon: "/solar-rocket-outline.svg",
    bgColor: "bg-[#edecfe]",
  },
];

// Lesson data
const lessonData = [
  {
    title: "קריאה והגיה בעברית למתקדמים",
    instructor: "אבשלום קור",
    duration: "16:00",
    image: "/unsplash-mq2xybhimkm-9.png",
    backgroundImage: "/background-1.svg",
  },
  {
    title: "קריאה והגיה בעברית למתקדמים",
    instructor: "אבשלום קור",
    duration: "16:00",
    image: "/unsplash-mq2xybhimkm-10.png",
    backgroundImage: "/background-2.svg",
  },
  {
    title: "קריאה והגיה בעברית למתקדמים",
    instructor: "אבשלום קור",
    duration: "16:00",
    image: "/unsplash-mq2xybhimkm-11.png",
    backgroundImage: "/background.svg",
  },
];
export default function Home() {
  const { children } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  return (
    <div className="w-full h-[165px]">
      <div className="w-full h-[165px] bg-[#cccccc]">
        <div className="w-full h-[50px] bg-white">
          <div className="relative w-full h-[50px]">
            <div className="h-[50px]">
              <div className="relative h-[50px] -left-0.5 bg-[#fadb391a]">
                <img
                  className="absolute w-full h-[50px] top-0 left-0.5"
                  alt="Background"
                  src="/mask-group.png"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="inline-flex flex-col items-start gap-6 md:absolute md:top-[130px] left-12 w-[93%]">
          {children?.length == 0 && (
            <div className="flex flex-col items-center w-full">
              {/* Decorative SVG line */}
              <svg width="120" height="32" viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
                <path d="M10 22 Q60 2 110 22" stroke="#4659F7" strokeWidth="3" fill="none"/>
                <circle cx="10" cy="22" r="4" fill="#4659F7"/>
                <circle cx="110" cy="22" r="4" fill="#4659F7"/>
              </svg>
              <button
                onClick={() => navigate("/add-child")}
                className="px-10 py-4 bg-gradient-to-r from-[#4659F7] to-[#3A4CD8] text-white rounded-2xl font-extrabold text-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-200"
              >
                <span className="flex items-center gap-2">
                  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="16" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                  הוסף ילד
                </span>
              </button>
            </div>
          )}
          {/* Child Sections */}
          {children?.map((child) => (
            <Card
              key={child._id}
              className="flex flex-col items-start gap-4 relative rounded-xl"
            >
              <CardContent className="flex flex-col  items-start gap-6 p-5 bg-white rounded-[20px_20px_0px_0px] w-full">
                {/* Child Header */}
                <div className="flex items-center justify-center gap-[70px] relative self-stretch w-full">
                  <div className="flex items-start gap-3 relative flex-1 grow">
                    <div className="flex items-start flex-1 grow flex-col relative">
                      <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-black text-[32px] tracking-[-0.28px] leading-9 [direction:rtl]">
                        {child.name}
                      </div>
                      <div className="px-0 py-3 flex flex-col items-start relative self-stretch w-full">
                        <div className="items-start gap-2.5 flex relative self-stretch w-full">
                          <div className="inline-flex items-center gap-2 flex-[0_0_auto] relative self-stretch">
                            <div className="relative w-fit [font-family:'Roboto',Helvetica] font-normal text-[#1d1d1d] text-base tracking-[0] leading-4 whitespace-nowrap">
                              {child.progress || 30}%
                            </div>
                          </div>
                          <div className="flex flex-col items-center justify-center gap-2.5 relative flex-1 self-stretch grow">
                            <div className="flex flex-col items-start justify-center gap-2.5 relative flex-1 self-stretch w-full grow">
                              <div className="flex flex-col items-start relative self-stretch w-full bg-[#eaeaea] rounded-[100px] overflow-hidden">
                                <Progress
                                  className="w-[166px] h-2 rounded-[100px] [background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                                  value={child.progress || 30}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="inline-flex flex-[0_0_auto] items-center gap-2 relative self-stretch">
                            <img
                              className="relative w-5 h-5"
                              alt="Cup"
                              src="/cup.svg"
                            />
                            <div className="relative w-fit [font-family:'Roboto',Helvetica] font-normal text-[#1d1d1d] text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                              {child.profileStep}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="inline-flex h-[92px] items-center justify-center gap-[11.5px] relative">
                      <Avatar className="relative w-[92px] h-[92px] rounded-[17888.25px] bg-slate-200">
                        <div
                          className="w-full h-full rounded-full"
                          style={{
                            background: `url(${child.profileImage}) 50% 50% / cover`,
                          }}
                        />
                      </Avatar>
                    </div>
                  </div>
                </div>

                {/* Stats Section */}
                <div className="flex items-start justify-center gap-4 relative self-stretch w-full bg-white rounded-xl">
                  <div className="flex flex-col items-start gap-2 relative flex-1 grow">
                    <Card className="flex flex-col items-start gap-3 relative self-stretch w-full bg-white rounded-xl border border-solid border-[#e1e1e1]">
                      <CardContent className="w-full">
                        <div className="pt-3 pb-2 px-0 flex flex-col items-start relative self-stretch w-full">
                          <div className="items-center justify-end gap-2.5 px-3 py-0 flex relative self-stretch w-full">
                            <div className="flex justify-end flex-1 grow items-center gap-2 relative self-stretch">
                              <div className="flex w-[412px] items-center justify-end relative self-stretch">
                                <img
                                  className="relative w-[42px] h-[42px] mt-[-11.00px] mb-[-11.00px]"
                                  alt="Star"
                                  src="/star.svg"
                                />
                                <div className="w-fit mt-[-4.00px] mb-[-2.00px] text-[20.7px] tracking-[-0.14px] leading-[25.6px] whitespace-nowrap relative [font-family:'Inter',Helvetica] font-semibold text-[#1d1d1d] text-center">
                                  {child.stars || 3}
                                </div>
                              </div>
                              <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                                צבירת כוכבים
                              </div>
                              <img
                                className="relative w-5 h-5"
                                alt="Chart"
                                src="/chart.svg"
                              />
                            </div>
                          </div>
                        </div>

                        <Separator className="border-[#f3f3f3]" />

                        <div className="items-center justify-center gap-4 px-3 py-1 flex relative self-stretch w-full">
                          {DummyData.map((stat, statIndex) => (
                            <div
                              key={statIndex}
                              className={`flex flex-col items-center justify-center gap-3 p-2 relative flex-1 grow ${stat.bgColor} rounded-lg border border-solid border-[#e1e1e1]`}
                            >
                              <div className="flex w-[46px] h-[46px] items-center justify-center gap-[10.95px] px-[3.29px] py-[4.38px] relative bg-white rounded-[109.52px]">
                                {stat.icon.includes(".svg") ? (
                                  <img
                                    className="relative w-6 h-6"
                                    alt={stat.title}
                                    src={stat.icon}
                                  />
                                ) : (
                                  <div
                                    className={`${
                                      stat.title === "לא הושלמו"
                                        ? "w-[23.94px] h-6"
                                        : stat.title === "לרמה הבאה"
                                        ? "w-6 h-[14.36px]"
                                        : "w-5 h-[17.7px]"
                                    } bg-[url(${
                                      stat.icon
                                    })] relative bg-[100%_100%]`}
                                  />
                                )}
                              </div>
                              <div className="self-stretch text-[42px] tracking-[-0.28px] leading-[52px] relative [font-family:'Inter',Helvetica] font-semibold text-[#1d1d1d] text-center">
                                {stat.value}
                              </div>
                              <div className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-base text-center tracking-[-0.28px] leading-5 [direction:rtl]">
                                {stat.title}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Lessons Section */}
                <div className="md:flex items-start gap-2.5 px-2.5 py-0 relative self-stretch w-full">
                  {/* Recorded Lessons */}
                  <div className="flex flex-col items-start gap-2.5 p-2.5 relative flex-1 grow">
                    <div className="flex h-5 justify-end w-full items-center gap-2 relative self-stretch">
                      <img
                        className="relative w-5 h-5"
                        alt="Chart"
                        src="/parent/chart.svg"
                      />
                      <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                        שיעורים מוקלטים
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3  gap-3 relative self-stretch w-full">
                      {lessonData.map((lesson, lessonIndex) => (
                        <Card
                          key={lessonIndex}
                          className="flex flex-col items-end justify-center gap-3 p-3 relative flex-1 grow bg-white rounded-xl border border-solid border-[#e1e1e1]"
                        >
                          <CardContent className="p-0 w-full">
                            <div className="flex flex-col h-[168px] items-start gap-[15.27px] relative self-stretch w-full">
                              <div className="flex flex-col items-start gap-[6.36px] relative self-stretch w-full flex-[0_0_auto] [background:url(/frame-2147223338-11.png)_50%_50%_/_cover]">
                                <img
                                  className="relative self-stretch w-full h-[168px] object-cover"
                                  alt="Lesson thumbnail"
                                  src={lesson.image}
                                />
                                <div className="absolute w-[57px] h-[57px] top-[55px] left-[98px]">
                                  <div
                                    className={`bg-[url(${lesson.backgroundImage})] relative w-[58px] h-[58px] -top-px -left-px bg-[100%_100%]`}
                                  >
                                    <div className="relative w-[34px] h-[34px] top-3 left-3">
                                      <img
                                        className="top-[7px] left-2.5 absolute w-[19px] h-[21px]"
                                        alt="Play"
                                        src="/play.svg"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-2.5 pt-0 pb-3 px-0 relative self-stretch w-full">
                              <div className="flex flex-col items-start relative self-stretch w-full">
                                <div className="relative self-stretch mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                                  {lesson.title}
                                </div>
                                <div className="flex items-start justify-end relative self-stretch w-full">
                                  <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                    {lesson.instructor}
                                  </div>
                                </div>
                              </div>

                              <div className="inline-flex items-center gap-1 px-3 py-1 relative flex-[0_0_auto] rounded-[100px] border border-solid border-[#d1d1d1]">
                                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                                  {lesson.duration}
                                </div>
                                <div className="gap-2.5 inline-flex items-center relative self-stretch flex-[0_0_auto]">
                                  <ClockIcon className="w-3.5 h-3.5" />
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming Lessons */}
                  <div className="flex flex-col items-start gap-2.5 p-2.5 relative flex-1 grow">
                    <div className="flex h-5 justify-end w-full items-center gap-2 relative self-stretch">
                      <img
                        className="relative w-5 h-5"
                        alt="Chart"
                        src="/parent/chart.svg"
                      />
                      <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#1d1d1d] text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                        שיעורים הבאים
                      </div>
                    </div>

                    <div className="flex items-center gap-3 relative self-stretch w-full">
                      {lessonData.map((lesson, lessonIndex) => (
                        <Card
                          key={lessonIndex}
                          className="flex flex-col items-end justify-center gap-3 p-3 relative flex-1 grow bg-white rounded-xl border border-solid border-[#e1e1e1]"
                        >
                          <CardContent className="p-0 w-full">
                            <div className="flex flex-col h-[168px] items-start gap-[15.27px] relative self-stretch w-full">
                              <div className="flex flex-col items-start gap-[6.36px] relative self-stretch w-full flex-[0_0_auto] [background:url(/frame-2147223338-11.png)_50%_50%_/_cover]">
                                <img
                                  className="relative self-stretch w-full h-[168px] object-cover"
                                  alt="Lesson thumbnail"
                                  src={lesson.image}
                                />
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-2.5 pt-0 pb-3 px-0 relative self-stretch w-full">
                              <div className="flex flex-col items-start relative self-stretch w-full">
                                <div className="relative self-stretch mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                                  {lesson.title}
                                </div>
                                <div className="flex items-start justify-end relative self-stretch w-full">
                                  <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                                    {lesson.instructor}
                                  </div>
                                </div>
                              </div>

                              <div className="inline-flex items-center gap-1 px-3 py-1 relative flex-[0_0_auto] rounded-[100px] border border-solid border-[#d1d1d1]">
                                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                                  {lesson.duration}
                                </div>
                                <div className="gap-2.5 inline-flex items-center relative self-stretch flex-[0_0_auto]">
                                  <ClockIcon className="w-3.5 h-3.5" />
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
