import { CalendarIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import KidDetails3 from "./ChildUpdate";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function KidDetails() {
  // Data for child tabs
  const [childTabs, setChildTabs] = useState([])
  const dispatch = useDispatch();
  const [childrenData, setChildrenData] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState(null);
  const navigate=useNavigate()

  useEffect(() => {
    const authToken = localStorage.getItem("accessToken");
    const getChildrenData = async () => {
      const response = await axios.get(
        axios.defaults.baseURL + "parent/get-children",
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
      const data = response.data.data;
      // Set first child as active by default
      const updatedData = data.map((child, index) => ({
        ...child,
        active: index === data.length - 1
      }));
      setChildTabs(updatedData);
      // Set the first child's ID as selected
      if (updatedData.length > 0) {
        setSelectedChildId(updatedData[0]._id);
        // Initialize data for the first child if not exists
        if (!childrenData.find(child => child.childId === updatedData[0]._id)) {
          setChildrenData(prev => [...prev, { 
            childId: updatedData[0]._id,
            about: ""
          }]);
        }
      }
    };
    getChildrenData();
  }, []);

  const handleChildTabClick = (id) => {
    console.log("id", id);
    setSelectedChildId(id);
    const updatedChildTabs = childTabs.map((tab) => {
      if (tab._id === id) {
        return { ...tab, active: true };
      }
      return { ...tab, active: false };
    });
    setChildTabs(updatedChildTabs);

    // Initialize child data if not exists
    if (!childrenData.find((child) => child.childId === id)) {
      setChildrenData((prev) => [
        ...prev,
        {
          childId: id,
          about: ""
        },
      ]);
    }
  };

  // Data for progress steps
  const progressSteps = [
    { id: 1, name: "פרטי הורה", active: true },
    { id: 2, name: "פרטי הילדים", active: false },
  ];

  const [isSubmit, setIsSubmit] = useState(false);
  const step=localStorage.getItem("registrationStep")

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
    navigate(`/update-child/:${step}`)
  };

  return (
    <div className="w-full h-screen bg-[#f6f7ff]">
      {/* {isSubmit ? (
        <KidDetails3 />
      ) : ( */}
        <div className="relative w-full h-full flex">
          {/* Form Section */}
          <div className="flex w-[50%] items-center gap-2.5 justify-center">
            {/* Progress Steps */}
            <div className="flex flex-col items-center gap-4 relative  w-full justify-center my-auto">
              <div className="relative [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] tracking-[0] leading-[48.0px] [direction:rtl]">
                פרטים לילדים
              </div>

              {/* Child Tabs */}
              <Tabs defaultValue="1" dir="rtl" className="">
                <TabsList className="flex flex-row-reverse items-start justify-end gap-1 relative self-stretch w-full flex-[0_0_auto] bg-transparent p-0 h-auto">
                  {/* <Button
                    variant="outline"
                    className="px-[30px] py-3 border-2 border-dashed border-[#1d1d1d] flex w-[136px] items-center justify-center relative rounded-[70px]"
                  >
                    <span className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-black text-base text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                      + הוסף ילד נוסף
                    </span>
                  </Button> */}

                  {childTabs?.map((tab, index) => (
                        <TabsTrigger
                          key={index}
                          value={tab._id.toString()}
                          className={`flex w-[136px] items-center justify-center px-0 py-3 relative ${
                            tab.active
                              ? "bg-[#4659f7] text-white border-0"
                              : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                          } rounded-[70px]`}
                          onClick={() => handleChildTabClick(tab._id)}
                        >
                          <span
                            className={`relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-inherit text-base text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]
                      ${
                        tab.active ? "text-white border-0" : "text-black border"
                      }`}
                          >
                            {`ילד ${childTabs.length - index}`}
                          </span>
                        </TabsTrigger>
                      ))}
                </TabsList>
              </Tabs>
              <div className="w-[530px] h-[400px]">
                <img src="/parent/Frame.png" alt="" className="w-full h-full" />
              </div>
              <button
                className="bg-[#4659f7] text-white py-3 rounded-full font-bold w-[530px] relative top-[-80px]"
                onClick={handleSubmit}
                type="button"
              >
                התחל
              </button>
            </div>
          </div>

          {/* Background and Image Section */}
          <div className="w-[50%] h-full bg-[url('/parent/Kid-group2.png')] bg-cover bg-center">
            <img
              src="/parent/Kid-group2.png"
              alt=""
              className="w-full h-full"
            />
          </div>
        </div>
      {/* )} */}
    </div>
  );
}
