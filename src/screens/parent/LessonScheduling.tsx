import { ChevronDownIcon, SearchIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

export default function LessonScheduling(): JSX.Element {
    const previousTeachers = [
        {
          id: 1,
          name: "אבשלום קור",
          title: "פרופסור ללשון העברית",
          rating: 4.8,
          reviews: "דירוג",
          image: "/parent/img3.png",
          badges: [
            { text: "שיעור אנגלית", icon: "/simple-icons-semanticscholar.svg" },
            { text: "מור מוסמך", icon: "/cup.svg" },
          ],
          description:
            "שמי אבשלום קור, ואני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. עבר השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה, שם אני מביא את השפה העברית אל הקהל הרחב בגישה נעימה וידידותית. לצד זאת, שימשתי יועץ לשוני לגופי תקשורת, ראה עוד",
          aboutTitle: "קצת ה '",
        },
        {
          id: 2,
          name: "אבשלום קור",
          title: "פרופסור ללשון העברית",
          rating: 4.8,
          reviews: "דירוג",
          image: "/parent/img2.png",
          badges: [
            { text: "שיעור אנגלית", icon: "/simple-icons-semanticscholar.svg" },
            { text: "מורה מוסמך", icon: "/cup.svg" },
          ],
          description:
            "שמי אבשלום קור, ואני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. עבר השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה, שם אני מביא את השפה העברית אל הקהל הרחב בגישה נעימה וידידותית. לצד זאת, שימשתי יועץ לשוני לגופי תקשורת, ראה עוד",
          aboutTitle: "קצת על המורה",
        },
        {
          id: 3,
          name: "אבשלום קור",
          title: "פרופסור ללשון העברית",
          rating: 4.8,
          reviews: "8 ביקורות",
          image: "/parent/img1.png",
          badges: [
            { text: "שיעור אנגלית", icon: "/simple-icons-semanticscholar.svg" },
            { text: "מורה מוסמך", icon: "/cup.svg" },
          ],
          description:
            "שמי אבשלום קור, ואני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי בירושלים ולמדתי לשון עברית ולימודים קלאסיים באוניברסיטה העברית. עבר השנים זכיתי להסביר על מילים, ביטויים וחידושי לשון בתוכניות רדיו וטלוויזיה, שם אני מביא את השפה העברית אל הקהל הרחב בגישה נעימה וידידותית. לצד זאת, שימשתי יועץ לשוני לגופי תקשורת, ראה עוד",
          aboutTitle: "קצת על המורה",
        },
      ];
    
      // Teacher data for recommended teachers
      const recommendedTeachers = [
        {
          id: 1,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-3.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
        {
          id: 2,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-4.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
        {
          id: 3,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-5.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
        {
          id: 4,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-6.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
        {
          id: 5,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-7.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
        {
          id: 6,
          name: "שם מורה",
          image: "/unsplash-mq2xybhimkm-8.png",
          rating: 4.2,
          reviews: 8,
          description:
            "אני חוקר ומרצה בתחום הלשון העברית, אוהב מילים ושפה, ומשתדל להפיץ את אהבת העברית לכל עבר. נולדתי ביו",
        },
      ];
  return (
    <section className="min-h-screen bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Header Section */}
        <header className="flex flex-col items-end gap-6 md:gap-8 mb-8 md:mb-12">
          <div className="w-full">
            <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[1000px] mx-auto">
              <h1 className="text-2xl md:text-4xl lg:text-[42px] font-normal text-black tracking-[-0.28px] leading-tight text-center md:text-right [direction:rtl] w-full">
                קביעת שיעור עם מורה
              </h1>

              {/* Search Bar */}
              <div className="w-full flex items-center gap-3 px-4 md:px-7 py-4 md:py-5 bg-[#f2f4ff] rounded-full">
                <img src="/parent/search-normal.svg" alt="search" className="w-5 h-5" />
                <Input
                  className="border-0 bg-transparent text-sm md:text-base font-medium text-right flex-1 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="חפש"
                />
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-end w-full">
            <Button
              variant="outline"
              className="h-12 px-4 bg-[#f3f4ff] rounded-full text-sm md:text-base"
            >
              <img src="/parent/chevron-down.svg" alt="filter" className="w-5 h-5 ml-2" />
              סינון
            </Button>
            <Button
              variant="outline"
              className="h-12 px-4 bg-[#f3f4ff] rounded-full text-sm md:text-base"
            >
              <img src="/parent/mage_filter.svg" alt="filter" className="w-5 h-5 ml-2" />
              סינון
            </Button>
          </div>
        </header>

        {/* Previous Teachers Section */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl lg:text-[28px] font-normal text-[#1d1d1d] leading-tight mb-6 [direction:rtl]">
            מורים שהילד למד איתם בעבר
          </h2>

          <div className="flex flex-col gap-4">
            {previousTeachers.map((teacher) => (
              <Card key={teacher.id} className="overflow-hidden">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Teacher Image */}
                    <div className="w-full lg:w-80 h-[200px] lg:h-auto">
                      <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Teacher Info */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                        {/* Rating */}
                        <div className="flex items-center gap-2 justify-end md:justify-start">
                          <span className="text-3xl font-normal">{teacher.rating}</span>
                          <img src="/parent/Star.svg" alt="rating" className="w-6 h-6" />
                          <span className="text-sm">{teacher.reviews}</span>
                        </div>

                        {/* Name and Title */}
                        <div className="text-right">
                          <h3 className="text-xl md:text-2xl font-normal mb-2">{teacher.name}</h3>
                          <p className="text-base md:text-lg text-[#1d1d1d]">{teacher.title}</p>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-3 justify-end mb-6">
                        {teacher.badges.map((badge, index) => (
                          <Badge
                            key={index}
                            className="px-3 py-1.5 bg-[#fadb391a] rounded-xl flex items-center gap-2"
                          >
                            <span className="text-sm">{badge.text}</span>
                            <img src={badge.icon} alt="" className="w-5 h-5" />
                          </Badge>
                        ))}
                      </div>

                      {/* Description */}
                      <div className="mb-6">
                        <h4 className="text-lg font-normal mb-2 [direction:rtl]">
                          {teacher.aboutTitle}
                        </h4>
                        <p className="text-sm leading-relaxed [direction:rtl]">
                          {teacher.description}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3 justify-end">
                        <Button className="w-full sm:w-auto px-6 py-3 rounded-full text-base">
                          קבע שיעור
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full sm:w-auto px-6 py-3 rounded-full text-base"
                        >
                          צפה בפרופיל
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center mt-6">
            <Button
              variant="outline"
              className="w-full sm:w-auto px-6 py-3 rounded-full text-base"
            >
              הצג הכל
            </Button>
          </div>
        </section>

        {/* Recommended Teachers Section */}
        <section>
          <h2 className="text-xl md:text-2xl lg:text-[28px] font-normal text-[#1d1d1d] leading-tight mb-6 [direction:rtl]">
            מורים שיכולים להתאים לך
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {recommendedTeachers.map((teacher) => (
              <Card key={teacher.id} className="flex flex-col">
                <CardContent className="p-3">
                  {/* Teacher Image */}
                  <div className="relative mb-4">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full aspect-[4/3] object-cover rounded-lg"
                    />
                    <span className="absolute bottom-2 right-2 text-white text-lg">
                      {teacher.name}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-end gap-2 mb-3">
                    <span className="text-sm">({teacher.reviews})</span>
                    <span className="text-xl">{teacher.rating}</span>
                    <img src="/star.svg" alt="rating" className="w-5 h-5" />
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#9e9e9e] line-clamp-3 [direction:rtl]">
                    {teacher.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
