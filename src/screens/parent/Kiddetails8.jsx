import { CalendarIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import FinalRegister from "./FinalRegister";
import axios from "axios";
import { useDispatch } from "react-redux";
import { updateChild } from "../../store/module/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function KidDetails() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authToken = localStorage.getItem("accessToken");
        if (!authToken) {
          navigate("/registration");
          return;
        }

        // Use the existing get-children endpoint to verify auth
        await axios.get(axios.defaults.baseURL + "parent/get-children", {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });
        setIsLoading(false);
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("accessToken");
        navigate("/registration");
      }
    };

    checkAuth();
  }, [navigate]);

  useEffect(() => {
    const registrationStep = localStorage.getItem("registrationStep");
    if (registrationStep) {
      const currentStep = window.location.pathname.split("/").pop();
      if (registrationStep !== currentStep) {
        navigate(`/update-child/${registrationStep}`);
      }
    }
  }, [navigate]);

  // Data for child tabs
  const [childTabs, setChildTabs] = useState([])
  const dispatch = useDispatch();
  const [childrenData, setChildrenData] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState(null);
  const [id, setId]=useState(null)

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
        active: index === data.lenth-1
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

  const handleChildTabClick = (id, index) => {
    console.log("id", id);
    setSelectedChildId(id);
    const updatedChildTabs = childTabs.map((tab) => {
      if (tab._id === id) {
        return { ...tab, active: true };
      }
      return { ...tab, active: false };
    });
    setChildTabs(updatedChildTabs);
    setId(index)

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
  console.log(id)

  // Data for progress steps
  const progressSteps = [
    { id: 1, name: "פרטי הורה", active: true },
    { id: 2, name: "פרטי הילדים", active: false },
  ];
  const [isSubmit, setIsSubmit] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();
    setIsSubmit(true);
    // Navigate to the final registration step
  }

  if(isSubmit){
    return <FinalRegister/>
  }
  return (
    <div className="w-full h-full bg-[#f6f7ff] overflow-hidden">
        <div className="relative w-full h-full flex items-center">
          <div className="flex w-[50%] items-center gap-2.5 p-2.5">
            <div className="flex flex-col items-center gap-8 relative flex-1 grow">
              {/* Progress Steps */}
              <div className="flex flex-col items-center gap-4 justify-center">

                <div className="relative self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] tracking-[0] leading-[48.0px] [direction:rtl]">
                  פרטים לילדים
                </div>

                {/* Child Tabs */}
                <Tabs defaultValue="1" dir="rtl" className="w-full">
                  <TabsList className="flex flex-row-reverse items-start justify-center gap-1 relative self-stretch w-full flex-[0_0_auto] bg-transparent p-0 h-auto">
                    {/* <Button
                      variant="outline"
                      className="px-[20px] py-3 border-2 border-dashed border-[#1d1d1d] flex w-[136px] items-center justify-center relative rounded-[70px]"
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
                          onClick={() => handleChildTabClick(tab._id, childTabs.length - index)}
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
              </div>
              <div className="w-[480px] bg-white p-6 rounded-lg">
                <h2 className="text-2xl text-center font-bold">הפרטים של ילד {id+1} הושלמו! בוא נמשיך..</h2>
                <img src="/parent/complete.svg" alt="" className="mt-4 mx-auto"/>
              </div>
               <div className="flex flex-col items-start gap-6 relative self-stretch w-[450px] flex-[0_0_auto] mx-auto">
                  <Button className="flex items-center justify-center gap-2 px-8 py-5 relative self-stretch w-full flex-[0_0_auto] bg-[#4659f7] rounded-[78px] overflow-hidden text-white text-lg"
                  onClick={handleNext}>
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-lg text-center tracking-[0] leading-[21.6px] whitespace-nowrap [direction:rtl]">
                      המשך
                    </span>
                  </Button>
                </div>
            </div>
          </div>

          {/* Background and Image Section */}
          <div className="w-[50%] h-full bg-[url('/parent/kid-details1.png')] bg-cover bg-center">
            {/* Right Side Image */}
           
          </div>
        </div>
    </div>
  );
}
