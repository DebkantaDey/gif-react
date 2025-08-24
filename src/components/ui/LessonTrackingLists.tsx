import { ChevronDownIcon } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";
import { Card, CardContent } from "./card";

// Define report data structure for reusability
const reportData = [
  {
    id: 1,
    date: "5.5.25",
    teacherName: "שתי שאלות",
    subject: "יסודות הכפל",
    progress: 59,
    details: [
      {
        skill: "הכפלה ב-2 שניות",
        performance: 80,
        teacherComment: "שתי שאלות",
        generalComment: "חשיבה מהירה, יכולת פתירת בעיות אך מתקשה בחישוב",
      },
      {
        skill: "הכפלה ב-2 שניות",
        performance: 80,
        teacherComment: "שתי שאלות",
        generalComment: "חשיבה מהירה, יכולת פתירת בעיות אך מתקשה בחישוב",
      },
    ],
  },
  {
    id: 2,
    date: "5.5.25",
    teacherName: "אבשלום קור",
    subject: "יסודות הכפל",
    progress: 59,
  },
  {
    id: 3,
    date: "5.5.25",
    teacherName: "אבשלום קור",
    subject: "יסודות הכפל",
    progress: 59,
  },
  {
    id: 4,
    date: "5.5.25",
    teacherName: "אבשלום קור",
    subject: "יסודות הכפל",
    progress: 59,
  },
  {
    id: 5,
    date: "5.5.25",
    teacherName: "אבשלום קור",
    subject: "יסודות הכפל",
    progress: 59,
  },
  {
    id: 6,
    date: "5.5.25",
    teacherName: "אבשלום קור",
    subject: "יסודות הכפל",
    progress: 59,
  },
];

// Circular progress component
const CircularProgress = ({ value }: { value: number }) => {
  return (
    <div className="relative w-[60px] h-[60px]">
      <div className="relative h-[60px]">
        <div className="flex flex-col w-[60px] items-start absolute top-0 left-0">
          <img
            className="relative self-stretch w-full h-[60px]"
            alt="Ellipse"
            src="/ellipse-2.svg"
          />
          <img
            className="relative self-stretch w-full h-[60px] mt-[-60px]"
            alt="Ellipse"
            src="/ellipse-3.svg"
          />
        </div>
        <div className="absolute top-[23px] left-[15px] [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-[14.4px] leading-[12.0px] tracking-[0] whitespace-nowrap">
          {value}%
        </div>
      </div>
    </div>
  );
};

// Report card component
const ReportCard = ({
    report,
    expanded = false,
  }: { report: (typeof reportData)[0]; expanded?: boolean }) => {
    return (
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value={`report-${report.id}`} className="border-0">
          <Card
            className={`${expanded ? "rounded-[12px_12px_12px_0px]" : "rounded-xl"} border border-solid border-[#d9d9d9]`}
          >
            <CardContent className="p-3">
              <div className="flex items-start justify-end gap-3 w-full">
                <div className="inline-flex flex-col items-end justify-around gap-2.5 self-stretch">
                  <div className="inline-flex flex-col items-end justify-between flex-1 grow">
                    <div className="w-[93px] mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm text-right tracking-[0] leading-6">
                      {report.date}
                    </div>
                    <AccordionTrigger className="p-0 hover:no-underline">
                      <div className="inline-flex items-start justify-end">
                        <div className="w-[93px] mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#1d1d1d] text-sm text-center tracking-[0] leading-6 [direction:rtl]">
                          צפה בדוח
                        </div>
                        <ChevronDownIcon className="w-6 h-6" />
                      </div>
                    </AccordionTrigger>
                  </div>
                </div>
  
                <div className="flex flex-col h-20 items-start justify-center gap-1 flex-1 grow">
                  <div className="self-stretch [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-base tracking-[0] leading-6 [direction:rtl]">
                    שם המורה: {report.teacherName}
                  </div>
                  <div className="self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-xl tracking-[0] leading-6 [direction:rtl]">
                    {report.subject}
                  </div>
                  <div className="flex items-start gap-2.5 self-stretch w-full">
                    <div className="inline-flex items-center gap-2 self-stretch">
                      <div className="w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#1d1d1d] text-xs leading-4 tracking-[0] whitespace-nowrap">
                        {report.progress}%
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2.5 flex-1 self-stretch grow">
                      <div className="flex flex-col items-end justify-center gap-2.5 flex-1 self-stretch w-full grow">
                        <div className="flex flex-col items-end self-stretch w-full bg-[#4e43f51a] rounded-[100px] overflow-hidden">
                          <div className="w-[107px] h-2 rounded-[100px] [background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="flex flex-col w-20 h-20 items-center justify-center gap-2.5 p-2 bg-[#4659f7] rounded-xl">
                  <div className="w-fit [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-2xl tracking-[0] leading-6 whitespace-nowrap">
                    M
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
  
          {report.details && (
            <AccordionContent className="pt-0 pb-0">
              <div className="flex items-start w-full">
                <div className="flex flex-col items-start gap-[22px] flex-1 self-stretch grow border border-solid border-[#cbcbcb]">
                  <div className="border-r [border-right-style:solid] flex items-center gap-2 p-3 self-stretch w-full bg-[#4e43f51a] border-white">
                    <div className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                      הערות כלליות
                    </div>
                  </div>
  
                  {report.details.map((detail, index) => (
                    <div
                      key={`general-comment-${index}`}
                      className="inline-flex items-center gap-2 p-3 flex-[0_0_auto] border-r [border-right-style:solid] border-b [border-bottom-style:solid] border-[#c1c1c1]"
                    >
                      <div className="flex flex-col w-[313.33px] items-start gap-2">
                        <div className="mt-[-1.00px] [font-family:'Cairo',Helvetica] font-medium text-black leading-6 self-stretch text-base tracking-[0] [direction:rtl]">
                          {detail.generalComment}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
  
                <div className="flex flex-col h-60 items-start flex-1 grow -ml-px border border-solid border-[#c1c1c1]">
                  <div className="flex items-center gap-2 p-3 self-stretch w-full bg-[#4e43f51a] border-l [border-left-style:solid] border-white">
                    <div className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                      הערות המורה
                    </div>
                  </div>
  
                  {report.details.map((detail, index) => (
                    <div
                      key={`teacher-comment-${index}`}
                      className="flex h-24 items-center justify-end gap-2 p-3 self-stretch w-full border-b [border-bottom-style:solid] border-[#c1c1c1]"
                    >
                      <div className="inline-flex items-end gap-2 flex-col">
                        <div className="w-[260px] mt-[-1.00px] [font-family:'Cairo',Helvetica] font-medium text-black text-base tracking-[0] leading-6 [direction:rtl]">
                          {detail.teacherComment}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
  
                <div className="flex items-start flex-1 self-stretch grow -ml-px border border-solid border-[#cbcbcb] flex-col">
                  <div className="flex items-center gap-2 p-3 self-stretch w-full bg-[#4e43f51a] border-l [border-left-style:solid] border-white">
                    <div className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                      ביצועים (%)
                    </div>
                  </div>
  
                  {report.details.map((detail, index) => (
                    <div
                      key={`performance-${index}`}
                      className="border-[#c1c1c1] flex items-center justify-end gap-2 p-3 flex-1 self-stretch w-full grow border-b [border-bottom-style:solid]"
                    >
                      <CircularProgress value={detail.performance} />
                    </div>
                  ))}
                </div>
  
                <div className="flex flex-col w-[500px] items-end self-stretch -ml-px">
                  <div className="justify-end border-l [border-left-style:solid] flex items-center gap-2 p-3 self-stretch w-full bg-[#4e43f51a] border-white">
                    <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-base text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                      מיומנויות ונושאים
                    </div>
                  </div>
  
                  {report.details.map((detail, index) => (
                    <div
                      key={`skill-${index}`}
                      className="border-r [border-right-style:solid] border-l [border-left-style:solid] border-[#cbcbcb] flex items-center justify-end gap-2 p-3 flex-1 self-stretch w-full grow border-b [border-bottom-style:solid]"
                    >
                      <div className="flex items-end justify-center gap-2 flex-1 grow flex-col">
                        <div className="w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] text-black text-xl text-center leading-6 whitespace-nowrap font-normal tracking-[0] [direction:rtl]">
                          {detail.skill}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionContent>
          )}
        </AccordionItem>
      </Accordion>
    );
  };

export const LessonTrackingLists = (): JSX.Element => {
  return (
    <div className="gap-1 flex flex-col items-start w-full">
      <div className="flex flex-col items-start gap-4 w-full">
        <div className="flex flex-col items-start w-full gap-3.5">
          <div className="items-start gap-2.5 flex w-full">
            <ReportCard report={reportData[0]} expanded={true} />
          </div>

          <ReportCard report={reportData[1]} />
        </div>

        <div className="items-start gap-3.5 flex flex-col w-full">
          <div className="items-start gap-2.5 flex w-full">
            <ReportCard report={reportData[2]} />
          </div>

          <ReportCard report={reportData[3]} />

          <div className="items-start gap-2.5 flex w-full">
            <ReportCard report={reportData[4]} />
          </div>

          <ReportCard report={reportData[5]} />
        </div>
      </div>
    </div>
  );
};
