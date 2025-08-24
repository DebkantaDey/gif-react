import { CheckIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import KidDetails8 from "./Kiddetails8";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import axios from "axios";
import { useDispatch } from "react-redux";
import { updateChild } from "../../store/module/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function KidDetails() {
  const navigate = useNavigate();
  // Data for child tabs
  const [childTabs, setChildTabs] = useState([])
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [childrenData, setChildrenData] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState(null);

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
        active: index === data.length -1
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

  const handleAboutChange = (e) => {
    const value = e.target.value;
    if (selectedChildId) {
      setChildrenData(prev => {
        const updatedChildren = prev.map(child => {
          if (child.childId === selectedChildId) {
            return { ...child, about: value };
          }
          return child;
        });
        return updatedChildren;
      });
    }
  };

  const [isSubmit, setIsSubmit] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting children data:", childrenData);
    setIsLoading(true);
    try {
      // Send all children data at once
      await dispatch(updateChild(childrenData)).unwrap();
      setIsSubmit(true);
      // Navigate to the next step (KidDetails8)
      navigate("/update-child/6");
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to update children:', error);
    }
  };

  return (
    <div className="h-screen bg-[#f6f7ff]">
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
                  <div className="flex flex-col gap-2 w-[550px]">
                    <label
                      htmlFor="about"
                      className="text-black text-base text-right"
                    >
                      ספר לנו במילים שלך על {childTabs.find(tab => tab._id === selectedChildId)?.name || 'הילד'}
                    </label>
                    <textarea
                      name="about"
                      id="about"
                      placeholder="טקסט"
                      className="w-full h-[100px] rounded-lg border border-gray-300 p-2 [direction:rtl]"
                      value={childrenData.find(child => child.childId === selectedChildId)?.about || ''}
                      onChange={handleAboutChange}
                    />
                  </div>
                  <button
                    className="bg-[#4659f7] text-white py-3 rounded-full font-bold w-[550px] relative mt-10"
                    type="submit"
                  >
                    {isLoading ? (
                      <div className="flex justify-center items-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                      </div>
                    ) : (
                      "הבא"
                    )}
                  </button>
                </form>
              </div>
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
