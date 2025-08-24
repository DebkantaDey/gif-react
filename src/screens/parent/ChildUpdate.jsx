import { CalendarIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import KidDetails5 from "./Kiddetails5";
import KidDetails6 from "./Kiddetails6";
import KidDetails7 from "./Kiddetails7"
import KidDetails8 from "./Kiddetails8"
import { useDispatch, useSelector } from "react-redux";
import { updateChild } from "../../store/module/auth/authSlice";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function KidDetails() {
  const navigate = useNavigate();
  const { step } = useParams();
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
  console.log("childTab", childTabs)
  const dispatch = useDispatch()
  useEffect(() => {
    const getChildrenData = async () => {
      try {
        const authToken = localStorage.getItem('accessToken')
        const response = await axios.get(axios.defaults.baseURL + 'parent/get-children', {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        })
        const data = response.data.data;
        // Set first child as active by default
        const updatedData = data.map((child, index) => ({
          ...child,
          active: index === 0
        }));
        setChildTabs(updatedData);
        // Set the first child's ID as selected
        if (updatedData.length > 0) {
          setSelectedChildId(updatedData[0]._id);
          // Initialize data for the first child if not exists
          if (!childrenData.find(child => child.childId === updatedData[0]._id)) {
            setChildrenData(prev => [...prev, { 
              childId: updatedData[0]._id, 
              learningPurpose: '' 
            }]);
          }
        }
      } catch (error) {
        console.error("Failed to fetch children:", error);
      }
    }
    getChildrenData()
  }, [])

  const [selectedChildId, setSelectedChildId] = useState(null)

  const [childrenData, setChildrenData] = useState([])

  const handleChildTabClick = (id) => {
    console.log("id", id)
    setSelectedChildId(id)
    const updatedChildTabs = childTabs.map(tab => {
      if (tab._id === id) {
        return { ...tab, active: true }
      }
      return { ...tab, active: false }
    })
    setChildTabs(updatedChildTabs)

    // Initialize child data if not exists
    if (!childrenData.find(child => child.childId === id)) {
      setChildrenData(prev => [...prev, { childId: id, learningPurpose: '' }])
    }
  }

  const [buttonGroup, setButtonGroup] = useState([
    { id: 1, name: "השכלה נוספת", active: false },
    { id: 2, name: "צבירת ביטחון", active: false },
    { id: 3, name: "שיפור ציונים", active: true },
  ]);
  const handleButtonClick = (id) => {
    const updatedButtonGroup = buttonGroup.map((item) => {
      if (item.id === id) {
        return { ...item, active: true }
      }
      return { ...item, active: false }
    })
    setButtonGroup(updatedButtonGroup)

    // Update learning purpose when button is clicked
    const selectedButton = buttonGroup.find(item => item.id === id)
    if (selectedButton && selectedChildId) {
      setChildrenData(prev => {
        const updatedChildren = prev.map(child => {
          if (child.childId === selectedChildId) {
            return { ...child, learningPurpose: selectedButton.name }
          }
          return child
        })
        console.log("updatedChildren", updatedChildren)
        return updatedChildren
      })
    }
  }

  const handleLearningPurposeChange = (e) => {
    const { name, value } = e.target
    console.log(name, value)
    console.log("selectedChildId", selectedChildId)
    setChildrenData(prev => {
      const updatedChildren = prev.map(child => {
        if (child.childId === selectedChildId) {
          return { ...child, learningPurpose: value }
        }
        return child
      })
      console.log("updatedChildren", updatedChildren)
      return updatedChildren
    })
  }

  const [isSubmit, setIsSubmit] = useState(false);
  const registrationStep = localStorage.getItem("registrationStep")

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting children data:", childrenData)
    console.log(registrationStep)
    
    try {
      // Send all children data at once
      await dispatch(updateChild(childrenData)).unwrap()
      setIsSubmit(true);
      // Navigate to the next step (KidDetails5)
      navigate("/update-child/3");
    } catch (error) {
      console.error('Failed to update children:', error)
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-[#f6f7ff] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4659f7]"></div>
      </div>
    );
  }

  // Render appropriate component based on step
  if (step === "3") {
    return <KidDetails6 />;
  } else if (step === "2") {
    return <KidDetails5 />;
  }
  else if (step === "4") {
    return <KidDetails7 />;
  }
  else if (step === "5") {
    return <KidDetails8 />;
  }

  return (
    <div className="w-full h-screen bg-[#f6f7ff] ">
        <div className="relative w-full h-full flex">
          {/* Form Section */}
          <div className="flex w-[50%] items-center gap-2.5 p-20 pt-16">
            <div className="flex flex-col items-end gap-8 relative flex-1 grow">
              {/* Progress Steps */}
              <form className="flex flex-col items-end gap-4 relative self-stretch w-full flex-[0_0_auto]" onSubmit={handleSubmit}>
                <div className="relative self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] tracking-[0] leading-[48.0px] [direction:rtl]">
                  היכרות עם ילד 1
                </div>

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

                    {childTabs?.slice().reverse().map((tab, index) => (
                      <TabsTrigger
                        key={index}
                        value={tab._id}
                        className={`flex w-[136px] items-center justify-center px-0 py-3 relative ${tab.active 
                            ? "bg-[#4659f7] text-white border-0"
                            : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                          } rounded-[70px]`}
                        onClick={() => handleChildTabClick(tab._id)}
                      >
                        <span
                          className={`relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-inherit text-base text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]
                      ${tab.active ? "text-white border-0" : "text-black border"
                            }`}
                        >
                          {`ילד ${childTabs.length - index}`}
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
                    name="learningPurpose"
                    id="learningPurpose"
                    placeholder="לכתוב כאן"
                    className="w-full h-[100px] rounded-lg border border-gray-300 p-2 [direction:rtl]"
                    value={childrenData.find(child => child.childId === selectedChildId)?.learningPurpose || ''}
                    onChange={handleLearningPurposeChange}
                  ></textarea>
                </div>
                <div className="flex items-center gap-2">
                  {buttonGroup.map((item) => (
                    <button
                      className={` px-[30px] py-2 border border-[#a5a3a3] flex  items-center justify-center relative rounded-[70px]
                      ${item.active
                          ? "bg-[#4659f7] text-white border-0"
                          : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                        }`}
                      key={item.id}
                      onClick={() => handleButtonClick(item.id)}
                      type="button"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
                <button className="bg-[#4659f7] text-white py-3 rounded-full font-bold w-[550px] relative" >
                  הבא
                </button>
              </form>
            </div>
          </div>

          {/* Background and Image Section */}
          <div className="w-1/2 h-full bg-[url('/parent/form-bg1.svg')] bg-cover bg-center">
            <img
              src="/parent/form-bg1.svg"
              alt=""
              className="w-full h-screen"
            />
          </div>
        </div>
    </div>
  );
}
