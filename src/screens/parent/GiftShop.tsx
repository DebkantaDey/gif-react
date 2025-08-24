import React, { useState } from "react";
import { ChevronDownIcon, PlusIcon, TrophyIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import ParentProgress from "../../components/ui/ParentProgress";
import Awardpopup from "../../components/ui/AwardPopup";
import ChildrenRequest from "../component/parent/ChildrenRequest";

export default function GiftShop(): JSX.Element {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6F7FF]">
      {/* Hero section */}
      <div className="w-full">
        <div className="w-full h-[150px] sm:h-[205px] bg-white relative">
          {/* Background images */}
          <div className="absolute inset-0">
            <div className="relative w-full h-full bg-[#fadb391a]">
              <img
                className="w-full h-full object-cover"
                alt="Mask group"
                src="/mask-group.png"
              />
            </div>
          </div>
          <div className="absolute inset-0">
            <div className="relative w-full h-full bg-[#fadb391a]">
              <img
                className="w-full h-full object-cover"
                alt="Mask group"
                src="/mask-group-1.png"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main frame content */}
      <section className="flex flex-col gap-4 w-full p-4 sm:p-8 md:p-12 relative top-[-100px] sm:top-[-200px]">
        <Card className="flex flex-col w-full gap-4 sm:gap-6 p-4 sm:p-5 bg-white rounded-[20px_20px_0px_0px] border-none">
          <ParentProgress bgColor={"#FFF"} color={"#000"} />

          <div className="flex flex-col md:flex-row items-start w-full bg-white gap-4">
            {/* Left side content */}
            <div className="flex flex-col gap-3 py-2 flex-1 w-full">
              {/* Top buttons and stats */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4">
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <Button
                    className="flex w-full sm:w-[168px] items-center justify-center gap-2.5 p-2.5 bg-[#4659f7] rounded-[62px]"
                    onClick={() => setShowPopup(true)}
                  >
                    <span className="[font-family:'Inter',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                      צור פרס חדש
                    </span>
                    <PlusIcon className="w-6 h-6" />
                  </Button>
                </div>

                {/* Stars and title */}
                <div className="flex flex-col items-end justify-center gap-2 w-full sm:w-auto">
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-sm font-medium text-[#010527] [direction:rtl]">
                      סך הכל כוכבים
                    </span>
                    <div className="flex items-center gap-1">
                      <img
                        className="w-6 sm:w-[35px] h-6 sm:h-[35px]"
                        alt="Star"
                        src="/star.svg"
                      />
                      <span className="text-2xl sm:text-[32px] font-normal text-[#010527]">
                        150
                      </span>
                    </div>
                  </div>
                  <h2 className="text-lg sm:text-xl font-normal text-[#010527] [direction:rtl]">
                    בקשות הילדים
                  </h2>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
                <Button
                  variant="outline"
                  className="flex-1 sm:w-[198px] flex items-center justify-center gap-2.5 p-2.5 rounded-[62px] border border-solid border-neutral-200"
                >
                  <span className="text-sm text-[#010527] [direction:rtl]">
                    יעדי תגמול
                  </span>
                  <div className="w-6 h-6 bg-[url(/layer-1-4.svg)]" />
                </Button>

                <Button className="flex-1 sm:w-[198px] flex items-center justify-center gap-2.5 p-2.5 bg-[#4659f7] rounded-[62px]">
                  <span className="text-sm text-white [direction:rtl]">
                    בקשות מתנה
                  </span>
                  <div className="w-[23.24px] h-6 bg-[url(/layer-1-1.svg)]" />
                </Button>
              </div>

              {/* Children Request Component */}
              <ChildrenRequest />
            </div>
          </div>
        </Card>
      </section>

      {/* Popup */}
      {showPopup && <Awardpopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}
