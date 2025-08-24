import { ClockIcon, Edit3Icon, StarIcon, TrophyIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Progress } from "../../../components/ui/progress";
import WeeklyChallengesGift from "../../component/teacher/WeeklyChallengesGift";


export const Giftshop = (): JSX.Element => {
  const gifts = [
    {
      id: 1,
      title: "סוני פלייסטיישן 5",
      stars: "36/1000 כוכבים",
      image: "/frame-2147223236.svg",
    },
    {
      id: 2,
      title: "כרטיס לפסטיגל",
      stars: "36/1000 כוכבים",
      image: "/frame-2147223236.svg",
    },
    {
      id: 3,
      title: "לישון אצל חבר",
      stars: "36/1000 כוכבים",
      image: "/frame-2147223236.svg",
    },
  ];

  const challenges = Array(9).fill({
    points: 25,
    title: "אתגר שבועי",
    description: "השלם 20 משפטים ב-48 שעות",
    progress: 59,
    remaining: "נשארו עוד 20 משפטים",
  });

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <div className="flex flex-col w-full px-4 sm:px-8 lg:px-16 py-6 sm:py-8 relative bg-[#fadb391a] overflow-hidden">
        {/* Decorative Elements - Fixed positioning */}
        <div className="hidden sm:block">
          <img
            className="absolute w-[84px] h-auto bottom-0 right-[5%] transform translate-y-1/2 z-0"
            alt="Vector"
            src="/vector-1.svg"
          />
          <img
            className="absolute w-[73px] h-auto top-[20%] left-[5%] z-0"
            alt="Decorative"
            src="/group-2.png"
          />
        </div>

        <div className="flex justify-end mb-6 relative z-10">
          <h3 className="text-end text-[#010527] text-xl sm:text-[28px] font-semibold [direction:rtl]">
            חנות מתנות
          </h3>
        </div>

        {/* Profile and Gift Section - Added proper z-index and spacing */}
        <div className="w-full relative z-10">
          <Card className="w-full bg-white shadow-lg rounded-xl">
            <CardContent className="p-4 sm:p-6">
              {/* Gift cards - Fixed layout and spacing */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gifts.map((gift) => (
                    <Card
                      key={gift.id}
                      className="border border-[#c3c3c3] rounded-xl hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center gap-3 justify-between">
                            <div className="flex flex-col gap-1">
                              <h4 className="text-[#010527] text-base font-medium [direction:rtl]">
                                {gift.title}
                              </h4>
                              <p className="text-[#6d6d6d] text-sm [direction:rtl]">
                                {gift.stars}
                              </p>
                            </div>
                            <img
                              className="w-20 h-20 object-contain"
                              alt="Gift image"
                              src={gift.image}
                            />
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className="flex-1 justify-center px-3 py-2 rounded-full border-[#4659f7] text-[#4659f7] text-xs [direction:rtl]"
                            >
                              פרטים
                            </Badge>
                            <Badge 
                              className="flex-1 justify-center px-3 py-2 rounded-full bg-[#4659f7] text-white text-xs [direction:rtl]"
                            >
                              בקש מתנה
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Weekly Challenges Section */}
      <section className="flex flex-col w-full items-center gap-4 sm:gap-6 py-6 sm:py-10 px-4 sm:px-8 lg:px-16 bg-[#F6F7FF]">
        <div className="w-full p-3 sm:p-4 bg-white rounded-xl">
          <h2 className="text-lg sm:text-xl text-[#010527] [direction:rtl] mb-4">
            האתגרים השבועיים שלי
          </h2>
          <WeeklyChallengesGift />
        </div>
      </section>
    </div>
  );
};
