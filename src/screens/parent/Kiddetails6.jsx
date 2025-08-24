import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { CheckIcon } from "lucide-react";
import KidDetails7 from "./Kiddetails7";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { useDispatch } from "react-redux";
import axios from "axios";
import { updateChild } from "../../store/module/auth/authSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function Kiddetails6() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const {step}=useParams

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

  const [childTabs, setChildTabs] = useState([]);
  console.log("childTab", childTabs);
  const dispatch = useDispatch();
  const [selectedChildId, setSelectedChildId] = useState(null);
  const [hobbies, setHobbies] = useState([
    { id: 1, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 2, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 3, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 4, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 5, name: "תחביב", image: "/parent/schools.svg", selected: true },
    { id: 6, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 7, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 8, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 9, name: "תחביב", image: "/parent/schools.svg", selected: false },
    { id: 10, name: "תחביב", image: "/parent/schools.svg", selected: false, },
    { id: 11, name: "תחביב", image: "/parent/schools.svg", selected: false, },
    { id: 12, name: "תחביב", image: "/parent/schools.svg", selected: false, },
    { id: 13, name: "תחביב", image: "/parent/schools.svg", selected: false, },
    { id: 14, name: "תחביב", image: "/parent/schools.svg", selected: false, },
    { id: 15, name: "תחביב", image: "/parent/schools.svg", selected: false, },
  ]);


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
      // Set last child as active by default
      const updatedData = data.map((child, index) => ({
        ...child,
        active: index === data.length - 1
      }));
      setChildTabs(updatedData);
      // Set the last child's ID as selected
      if (updatedData.length > 0) {
        const lastChildId = updatedData[updatedData.length - 1]._id;
        setSelectedChildId(lastChildId);
        // Initialize data for the last child if not exists
        if (!childrenData.find(child => child.childId === lastChildId)) {
          setChildrenData(prev => [...prev, { 
            childId: lastChildId,
            topics: [],
            learningPurpose: "",
            hobbies: [],
            other: "",
            about: ""
          }]);
        }
      }
    };
    getChildrenData();
  }, []);
  console.log(childTabs)


  const [childrenData, setChildrenData] = useState([]);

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
          topics: [],
          learningPurpose: "",
          hobbies: [],
          other: "",
          about: ""
        },
      ]);
    }

    // Load the selected hobbies for this child
    const childData = childrenData.find(child => child.childId === id);
    if (childData) {
      // Set hobbies based on child's data using hobby id
      const updatedHobbies = hobbies.map(hobby => ({
        ...hobby,
        selected: childData.hobbies.includes(hobby.id)
      }));
      setHobbies(updatedHobbies);
    } else {
      // If no data for this child, all hobbies should be unselected
      setHobbies(prev => prev.map(hobby => ({ ...hobby, selected: false })))
    }
  };

  // Data for hobby cards

  const handleHobbyClick = (hobbyId) => {
    if (!selectedChildId) return;

    // Update the hobbies state - only toggle the clicked hobby
    const updatedHobbies = hobbies.map((item) =>
      item.id === hobbyId ? { ...item, selected: !item.selected } : item
    );
    setHobbies(updatedHobbies);

    // Update the selected hobbies for the current child using hobby id
    setChildrenData(prev => {
      const updatedChildren = prev.map(child => {
        if (child.childId === selectedChildId) {
          const selectedHobbies = updatedHobbies
            .filter(hobby => hobby.selected)
            .map(hobby => hobby.id);
          return {
            ...child,
            hobbies: selectedHobbies
          };
        }
        return child;
      });
      return updatedChildren;
    });
  };

  // Update hobbies when child data changes
  useEffect(() => {
    if (selectedChildId) {
      const childData = childrenData.find(child => child.childId === selectedChildId);
      if (childData) {
        const updatedHobbies = hobbies.map(hobby => ({
          ...hobby,
          selected: childData.hobbies.includes(hobby.id)
        }));
        setHobbies(updatedHobbies);
      }
    }
  }, [childrenData]);

  // Initialize hobbies state when component mounts
  useEffect(() => {
    // Start with all hobbies unselected
    setHobbies(prev => prev.map(hobby => ({ ...hobby, selected: false })));
  }, []);

  const handleOtherChange = (e) => {
    const value = e.target.value;
    if (selectedChildId) {
      setChildrenData(prev => {
        const updatedChildren = prev.map(child => {
          if (child.childId === selectedChildId) {
            return { ...child, other: value };
          }
          return child;
        });
        return updatedChildren;
      });
    }
  };

  // Update other input when child tab changes
  useEffect(() => {
    if (selectedChildId) {
      const childData = childrenData.find(child => child.childId === selectedChildId);
      if (childData) {
        // The other input will automatically update through its value prop
        // which is bound to childrenData.find(child => child.childId === selectedChildId)?.other
      }
    }
  }, [selectedChildId, childrenData]);

  const [isSubmit, setIsSubmit] = useState(false);

  const handleNext = async (e) => {
    e.preventDefault();
    console.log("Submitting children data:", childrenData);
    setIsLoading(true)

    const updatedChildrenData = childrenData.map(child => ({
      ...child,
      hobbies: hobbies.filter(hobby => hobby.selected).map(hobby => hobby.name)
    }));
    console.log("updatedChildrenData", updatedChildrenData)

    try {
      // Send all children data at once
      await dispatch(updateChild(updatedChildrenData)).unwrap();
      setIsSubmit(true);
      // Navigate to the next step (KidDetails7)
      navigate("/update-child/5");
      setIsLoading(false)
    } catch (error) {
      console.error('Failed to update children:', error);
    }
  };

  return (
    <div className="h-screen bg-[#f6f7ff] overflow-hidden">
      <div className="relative h-screen">
        {/* Main Content */}
          <div className="flex h-full">
            {/* Left Side - Form */}
            <div className="flex w-[50%] p-10 my-auto mx-auto">
              <div className="flex flex-col items-center gap-8 w-full">
                {/* Header Section */}
                <div className="flex flex-col items-center gap-4">
                  <h1 className="self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] leading-[48px] [direction:rtl]">
                    היכרות עם ילד 1
                  </h1>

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

                  {/* Question */}
                  <h2 className="self-stretch [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-xl leading-5 [direction:rtl]">
                    שאלה 3: מהם התחביבים של ילד 1?
                  </h2>
                </div>

                {/* Hobbies Grid */}
                <div className="flex flex-col items-end gap-2">
                  {/* First Row */}
                  <div className="grid grid-cols-5 gap-2.5 w-[556px]">
                    {hobbies.map((hobby) => (
                      <Card
                        key={hobby.id}
                        className={`h-[100px] rounded-xl ${hobby.selected ? "bg-[#fefbeb]" : "bg-white"
                          }`}
                        onClick={() => handleHobbyClick(hobby.id)}
                      >
                        <CardContent className="flex flex-col items-end gap-3 p-3 h-full">
                          <div className="self-stretch mt-[-1px]">
                            {hobby.selected ? (
                              <div className="flex items-start gap-2.5">
                                <div className="w-5 h-5 rounded-full bg-[#4659f7]">
                                  <CheckIcon className="w-5 h-5 text-white text-center text-xs" />
                                </div>
                                <div className="w-[49px] flex items-center justify-center">
                                  <div className="font-normal text-base [direction:rtl]">
                                    {hobby.name}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="font-normal text-base [direction:rtl]">
                                {hobby.name}
                              </div>
                            )}
                          </div>
                          <img
                            className="w-11 h-[43.53px]"
                            alt="Hobby icon"
                            src={hobby.image}
                          />
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Second Row */}
                  {/* <div className="grid grid-cols-5 gap-2.5 w-[556px]">
                    {hobbies.slice(5, 10).map((hobby) => (
                      <Card
                        key={hobby.id}
                        className="h-[100px] rounded-xl bg-white"
                      >
                        <CardContent className="flex flex-col items-end gap-3 p-3 h-full">
                          <div className="self-stretch mt-[-1px] font-normal text-base [direction:rtl]">
                            {hobby.name}
                          </div>
                          <img
                            className="w-11 h-[43.53px]"
                            alt="Hobby icon"
                            src={hobby.image}
                          />
                        </CardContent>
                      </Card>
                    ))}
                  </div> */}

                  {/* Third Row */}
                  {/* <div className="grid grid-cols-5 gap-2.5 w-[556px]">
                    {hobbies.slice(10, 15).map((hobby) => (
                      <Card
                        key={hobby.id}
                        className="h-[100px] rounded-xl bg-white"
                      >
                        <CardContent className="flex flex-col items-end gap-3 p-3 h-full">
                          <div className="self-stretch mt-[-1px] font-normal text-base [direction:rtl]">
                            {hobby.name}
                          </div>
                          <img
                            className="w-11 h-[43.53px]"
                            alt="Hobby icon"
                            src={hobby.image}
                          />
                        </CardContent>
                      </Card>
                    ))}
                  </div> */}

                  {/* Other Input */}
                  <div className="w-[556px]">
                    <div className="flex flex-col items-end gap-1 h-[81px]">
                      <label className="self-stretch font-normal text-sm text-[#6d6d6d] [direction:rtl]">
                        אחר
                      </label>
                      <Input
                        className="px-6 py-6 bg-white rounded-[88px] border border-[#eaecf0] text-right [direction:rtl]"
                        placeholder="טקסט"
                        name="other"
                        value={childrenData.find(child => child.childId === selectedChildId)?.other || ''}
                        onChange={handleOtherChange}
                      />
                    </div>
                  </div>

                  {/* Next Button */}
                  <div className="w-[556px]">
                    <Button
                      className="w-full px-8 py-5 bg-[#4659f7] rounded-[78px] text-white text-lg"
                      onClick={handleNext}
                    >
                      {isLoading ? (
                        <div className="flex justify-center items-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                        </div>
                      ) : (
                        "הבא"
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="w-[50%] h-full bg-[url('/parent/Kid-group2.png')] bg-cover bg-center">
              {/* <img src="/parent/form-bg1.svg" alt="" className="w-full h-full" /> */}
            </div>
          </div>
      </div>
    </div>
  );
}
