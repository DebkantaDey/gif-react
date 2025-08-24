import React from "react";
import { SearchIcon } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";

export const TeacherBooking = (): JSX.Element => {
  const teachers = [
    {
      id: 1,
      name: "שם מורה",
      rating: 4.8,
      reviews: 8,
      image: "https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg",
      badges: ["שיעור אונליין", "מורה מוסמך"],
      shortDescription: "תיאור קצר",
      description: "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. במהלך השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה.",
    },
    {
      id: 2,
      name: "שם מורה",
      rating: 4.8,
      reviews: 8,
      image: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg",
      badges: ["שיעור אונליין"],
      shortDescription: "תיאור קצר",
      description: "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. במהלך השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה.",
    },
    {
      id: 3,
      name: "אבשלום קור",
      rating: 4.8,
      reviews: 8,
      image: "https://images.pexels.com/photos/5212340/pexels-photo-5212340.jpeg",
      badges: ["שיעור אונליין", "מורה מוסמך"],
      shortDescription: "מעורר השראה בשפה ובניסיון בכל תלמיד",
      description: "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. במהלך השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה.",
    },
  ];

  return (
    <div className="flex flex-col items-center px-12 py-8">
      <div className="w-full max-w-[1440px]">
        <h1 className="text-[32px] font-['Secular_One'] text-right mb-8">קביעת שיעור עם מורה</h1>

        {/* Search Section */}
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="חפש"
            className="w-full h-12 px-4 rounded-lg bg-[#F8F8F8] text-right"
            dir="rtl"
          />
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>

        {/* Filters */}
        <div className="flex justify-end gap-4 mb-8">
          <Button variant="outline" className="text-[#4659F7] border-[#4659F7] rounded-full px-6">
            סנן
          </Button>
          <Button variant="outline" className="text-[#4659F7] border-[#4659F7] rounded-full px-6">
            סגנון
          </Button>
          <Button variant="outline" className="text-[#4659F7] border-[#4659F7] rounded-full px-6">
            זמן
          </Button>
        </div>

        {/* Teacher Cards */}
        <div className="space-y-4">
          {teachers.map((teacher) => (
            <Card key={teacher.id} className="bg-[#FADB391A] border-none rounded-xl">
              <CardContent className="p-6">
                <div className="flex gap-8">
                  {/* Left Column - Stats and Buttons */}
                  <div className="flex flex-col gap-8 w-[475px]">
                    {/* Stats */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center">
                          <span className="font-['Rubik'] font-medium text-[28px] text-[#010527]">₪120</span>
                        </div>
                        <span className="font-['Inter'] font-medium text-base text-[#010527]">לשיעור</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="flex items-center">
                          <span className="font-['Rubik'] font-medium text-[28px] text-[#010527]">122</span>
                        </div>
                        <span className="font-['Inter'] font-medium text-base text-[#010527]">שיעורים</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1">
                          <span className="font-['Rubik'] font-medium text-[28px] text-[#010527]">{teacher.rating}</span>
                          <img src="/star.svg" alt="rating" className="w-[22px] h-[22px]" />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-['Inter'] font-medium text-base text-[#010527]">דירוגים</span>
                          <span className="font-['Inter'] font-medium text-base text-[#010527]">({teacher.reviews})</span>
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col gap-2">
                      <Button className="w-full h-[54px] bg-[#4659F7] rounded-2xl text-xl font-['Secular_One']">
                        קבע שיעור עכשיו
                      </Button>
                      <Button variant="outline" className="w-full h-[54px] border-[#4659F7] rounded-2xl text-xl font-['Secular_One'] text-[#4659F7]">
                        צפה בפרופיל
                      </Button>
                    </div>
                  </div>

                  {/* Right Column - Teacher Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex flex-col items-end">
                        <div className="flex flex-col items-end gap-3">
                          <h2 className="text-[32px] font-['Secular_One'] text-black">{teacher.name}</h2>
                          <h3 className="text-xl font-['Secular_One'] text-[#1D1D1D]">{teacher.shortDescription}</h3>
                        </div>
                        <div className="flex gap-3 mt-7">
                          {teacher.badges.map((badge, index) => (
                            <div key={index} className="flex items-center gap-2 px-2 py-1 bg-[#FADB391A] rounded-xl">
                              <span className="font-['Roboto'] text-base text-[#1D1D1D]">{badge}</span>
                              {index === 0 ? (
                                <img src="/simple-icons-semanticscholar.svg" alt="icon" className="w-6 h-6" />
                              ) : (
                                <img src="/cup.svg" alt="icon" className="w-6 h-6" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-[168px] h-[168px] rounded-xl object-cover"
                      />
                    </div>
                    <p className="text-sm text-right text-black font-['Inter'] font-light leading-5">
                      {teacher.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};