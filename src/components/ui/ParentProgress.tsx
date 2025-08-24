import React from 'react';
import { ChevronDownIcon, PlusIcon, TrophyIcon } from "lucide-react";
import { Button } from "./button";
import { Progress } from "./progress";


export default function ParentProgress({bgColor, color}: {bgColor: string, color: string}) {
  return (
    <header className="md:flex items-center justify-between gap-[70px] w-full">
            <div className="flex items-center gap-[9px]">
              <Button
                variant="outline"
                className="flex items-center justify-center gap-2 p-2.5 rounded-[72px] border border-solid border-[#e1e1e1]"
                style={{backgroundColor: bgColor, color: color}}
              >
                <ChevronDownIcon className="w-6 h-6" />
                <span className="[font-family:'Inter',Helvetica] font-normal text-[#010527] text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]" style={{color: color}}>
                  בחר ילד
                </span>
              </Button>
            </div>

            <div className="flex items-start gap-3 flex-1">
              <div className="flex flex-col items-start flex-1">
                <h1 className="self-stretch mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-[20px] md:text-[32px] tracking-[-0.28px] leading-9 [direction:rtl]">
                  רומי בן ארי
                </h1>

                <div className="py-3 self-stretch w-full">
                  <div className="flex items-start gap-2.5 w-full">
                    <div className="flex items-center gap-2 self-stretch">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#010527] text-base tracking-[0] leading-4 whitespace-nowrap">
                        59%
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2.5 flex-1 self-stretch">
                      <div className="flex flex-col items-start justify-center gap-2.5 flex-1 self-stretch w-full">
                        <div className="w-full bg-[#4e43f51a] rounded-[100px] overflow-hidden">
                          <Progress
                            value={59}
                            className="h-2 rounded-[100px] "
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-stretch">
                      <TrophyIcon className="w-5 h-5 text-yellow-500" />
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#010527] text-base text-left tracking-[0] leading-4 whitespace-nowrap [direction:rtl]">
                        שלב 4
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center self-stretch">
                <div className="w-20 h-20 rounded-[15555px] bg-[url(..//img-1.png)] bg-cover bg-center" />
              </div>
            </div>
          </header>
  )
}
