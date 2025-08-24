import { CalendarIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import KidDetails4 from "./ChildUpdate";
import { useNavigate } from "react-router-dom";

export default function KidDetails(): JSX.Element {
  // Data for child tabs
  const childTabs = [
    { id: 3, name: "ילד 3", active: false },
    { id: 2, name: "ילד 2", active: false },
    { id: 1, name: "ילד 1", active: true },
  ];

  const buttonGroup = [
    { id: 1, name: "השכלה נוספת", active: false },
    { id: 2, name: "צבירת ביטחון", active: false },
    { id: 3, name: "שיפור ציונים", active: true },
  ];

  const [isSubmit, setIsSubmit] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmit(true);
    navigate("/update-child");
  };

  return (
    <div className="w-full h-full bg-[#f6f7ff] overflow-hidden">
        <div className="relative w-full h-full flex items-center">
          {/* Form Section */}
          <div className="flex w-[50%] items-center gap-2.5 p-20 pt-16">
            <div className="flex flex-col items-end gap-8 relative flex-1 grow">
              {/* Progress Steps */}
              <div className="flex flex-col items-end gap-4 relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] tracking-[0] leading-[48.0px] [direction:rtl]">
                  היכרות עם ילד 1
                </div>
                <form action="" onSubmit={handleSubmit}>
                  {/* Child Tabs */}
                  <Tabs defaultValue="1" dir="rtl" className="w-full">
                    <TabsList className="flex flex-row-reverse items-start justify-end gap-1 relative self-stretch w-full flex-[0_0_auto] bg-transparent p-0 h-auto">
                      {/* <Button
                        variant="outline"
                        className="px-[30px] py-3 border-2 border-dashed border-[#1d1d1d] flex w-[136px] items-center justify-center relative rounded-[70px]"
                      >
                        <span className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-black text-base text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                          + הוסף ילד נוסף
                        </span>
                      </Button> */}

                      {childTabs.map((tab) => (
                        <TabsTrigger
                          key={tab.id}
                          value={tab.id.toString()}
                          className={`flex w-[136px] items-center justify-center px-0 py-3 relative ${
                            tab.active
                              ? "bg-[#4659f7] text-white border-0"
                              : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                          } rounded-[70px]`}
                        >
                          <span
                            className={`relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-inherit text-base text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]
                      ${
                        tab.active ? "text-white border-0" : "text-black border"
                      }`}
                          >
                            {tab.name}
                          </span>
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                  <div className="flex flex-col gap-2 w-[550px]">
                    <label
                      htmlFor="text"
                      className="text-black text-base text-right"
                    >
                      שאלה 1: מהי מטרת הלמידה
                    </label>
                    <textarea
                      name="שאלה 1: מהי מטרת הלמידה"
                      id="שאלה 1: מהי מטרת הלמידה"
                      placeholder="לכתוב כאן"
                      className="w-full h-[100px] rounded-lg border border-gray-300 p-2 [direction:rtl]"
                    ></textarea>
                  </div>
                  <div className="flex items-center gap-2">
                    {buttonGroup.map((item) => (
                      <button
                        className={` px-[30px] py-2 border border-[#a5a3a3] flex  items-center justify-center relative rounded-[70px]`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                  <button
                    className="bg-[#4659f7] text-white py-3 rounded-full font-bold w-[550px] relative"
                    type="submit"
                  >
                    הבא
                  </button>
                </form>
              </div>

              <form onSubmit={handleSubmit} className="w-full space-y-6">
                {/* Child Tabs */}
                <Tabs defaultValue="1" dir="rtl" className="w-full">
                  <TabsList className="flex flex-wrap flex-row-reverse items-start gap-2 w-full bg-transparent p-0 h-auto">
                    <Button
                      variant="outline"
                      className="px-4 sm:px-[30px] py-2 sm:py-3 border-2 border-dashed border-[#1d1d1d] flex min-w-[120px] sm:w-[136px] items-center justify-center rounded-[70px] text-sm sm:text-base"
                    >
                      + הוסף ילד נוסף
                    </Button>

                    {childTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id.toString()}
                        className={`flex min-w-[100px] sm:w-[136px] items-center justify-center px-3 py-2 sm:py-3 ${
                          tab.active
                            ? "bg-[#4659f7] text-white border-0"
                            : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                        } rounded-[70px] text-sm sm:text-base`}
                      >
                        {tab.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>

                {/* Question Section */}
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="learningPurpose"
                    className="text-black text-sm sm:text-base text-right"
                  >
                    שאלה 1: מהי מטרת הלמידה
                  </label>
                  <textarea
                    id="learningPurpose"
                    name="learningPurpose"
                    placeholder="לכתוב כאן"
                    className="w-full h-[100px] rounded-lg border border-gray-300 p-2 [direction:rtl] text-sm sm:text-base"
                  ></textarea>
                </div>

                {/* Button Group */}
                <div className="flex flex-wrap items-center gap-2 justify-end">
                  {buttonGroup.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`px-3 sm:px-[30px] py-2 border flex items-center justify-center rounded-[70px] text-sm sm:text-base
                        ${
                          item.active
                            ? "bg-[#4659f7] text-white border-0"
                            : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                        }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#4659f7] text-white py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base"
                >
                  הבא
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Background Image Section */}
        <div className="hidden lg:block w-1/2 h-full">
          <div
            className="w-full h-screen bg-cover bg-center"
            style={{ backgroundImage: "url('/parent/form-bg1.svg')" }}
          />
        </div>
      </div>
  );
}
