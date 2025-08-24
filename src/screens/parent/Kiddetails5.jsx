import { CheckIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import KidDetails6 from "./Kiddetails6";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { useDispatch } from "react-redux";
import axios from "axios";
import { updateChild } from "../../store/module/auth/authSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function KidDetails() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const { step } = useParams();
  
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
  const [childTabs, setChildTabs] = useState([]);
  console.log("childTab", childTabs);
  const dispatch = useDispatch();
  const [selectedChildId, setSelectedChildId] = useState(null);

  useEffect(() => {
    const getChildrenData = async () => {
      try {
        const authToken = localStorage.getItem("accessToken");
        const response = await axios.get(
          axios.defaults.baseURL + "parent/get-children",
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
            },
          }
        );
        setIsLoading(false)
        const data = response.data.data;
        // Set first child as active by default
        const updatedData = data.map((child, index) => ({
          ...child,
          active: index === data.length -1
        }));
        setChildTabs(updatedData);
        setSelectedChildId(updatedData[updatedData.length-1]._id)
        // Set the first child's ID as selected
        if (updatedData.length > 0) {
          setSelectedChildId(updatedData[updatedData.length-1]._id);
          // Initialize data for the first child if not exists
          if (!childrenData.find(child => child.childId === updatedData[0]._id)) {
            setChildrenData(prev => [...prev, { 
              childId: updatedData[0]._id,
              topics: [],
              learningPurpose: "",
              hobbies: [],
              other: "",
              about: ""
            }]);
          }
        }
      } catch (error) {
        console.error("Failed to fetch children:", error);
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
  };

  // Data for learning topics
  const [learningTopics, setLearningTopics] = useState([
    { id: 1, name: "מתמטיקה", selected: false },
    { id: 2, name: "היסטוריה", selected: false },
    { id: 3, name: "אנגלית", selected: false },
    { id: 4, name: "עברית", selected: false },
    { id: 5, name: "כישורי חיים", selected: false },
    { id: 6, name: "ספרות", selected: false },
  ]);

  const handleLearningTopicClick = (topicId) => {
    // Update the learning topics state
    console.log("topicId", topicId)
    const updatedLearningTopics = learningTopics.map((item) =>
      item.id === topicId ? { ...item, selected: !item.selected } : item
    );
    setLearningTopics(updatedLearningTopics);
    console.log("selectedChildId", selectedChildId)

    // Update the selected topics for the current child
    if (selectedChildId) {
      setChildrenData(prev => {
        const updatedChildren = prev.map(child => {
          if (child.childId === selectedChildId) {
            const selectedTopics = updatedLearningTopics
              .filter(topic => topic.selected)
              .map(topic => topic.name);
            return { 
              ...child, 
              topics: selectedTopics 
            };
          }
          return child;
        });
        return updatedChildren;
      });
    }
  };

  // Update learning topics when child tab changes
  useEffect(() => {
    if (selectedChildId) {
      const childData = childrenData.find(child => child.childId === selectedChildId);
      if (childData) {
        const updatedTopics = learningTopics.map(topic => ({
          ...topic,
          selected: childData.topics.includes(topic.name)
        }));
        setLearningTopics(updatedTopics);
      } else {
        // Reset topics if no data for this child
        setLearningTopics(prev => prev.map(topic => ({ ...topic, selected: false })));
      }
    }
  }, [selectedChildId]);

  const [selectedTopics, setSelectedTopics]=useState([])
  const handleSelectedTopics=(id)=>{
    
  }

  const [isSubmit, setIsSubmit] = useState(false);
  const registrationStep=localStorage.getItem("registrationStep")

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting children data:", childrenData);
    setIsLoading(true)
    try {
      // Send all children data at once
      await dispatch(updateChild(childrenData)).unwrap();
      setIsSubmit(true);
      // Navigate to the next step (KidDetails6)
      setIsLoading(false)
      navigate("/update-child/4");
    } catch (error) {
      console.error('Failed to update children:', error);
    }
  };

  return (
    <div className="h-screen bg-[#f6f7ff]">
        <div className="relative h-screen">
          {/* Main content area */}
          <div className="flex h-full">
            {/* Left side - Form content */}
            <div className="w-[50%] flex justify-center items-start my-auto">
              <div className="w-[612px] flex items-center gap-2.5 p-2.5">
                <div className="flex flex-col items-end gap-8 w-full">
                  {/* Header and child tabs */}
                  <div className="flex flex-col items-end gap-4 w-full">
                    <div className="w-full [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-[40px] leading-[48.0px] [direction:rtl]">
                      היכרות עם ילד 1
                    </div>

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
                  </div>

                  <Tabs defaultValue="1" dir="rtl" className="w-full">
                    <TabsList className="flex flex-wrap flex-row-reverse items-start justify-end gap-2 relative self-stretch w-full flex-[0_0_auto] bg-transparent p-0 h-auto">
                      <Button
                        variant="outline"
                        className="px-[15px] md:px-[30px] py-2 md:py-3 border-2 border-dashed border-[#1d1d1d] flex min-w-[120px] md:w-[136px] items-center justify-center relative rounded-[70px] text-sm md:text-base"
                      >
                        + הוסף ילד נוסף
                      </Button>

                      {childTabs?.map((tab, index) => (
                        <TabsTrigger
                          key={index}
                          value={tab._id.toString()}
                          className={`flex min-w-[120px] md:w-[136px] items-center justify-center px-3 py-2 md:py-3 relative text-sm md:text-base ${
                            tab.active
                              ? "bg-[#4659f7] text-white border-0"
                              : "bg-[#ffffff] text-black border border-solid border-[#eaecf0]"
                          } rounded-[70px]`}
                          onClick={() => handleChildTabClick(tab._id)}
                        >
                          {`ילד ${childTabs.length - index}`}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>

                {/* Question card */}
                <form
                  className="flex flex-col items-end gap-6 w-full"
                  onSubmit={handleSubmit}
                >
                  <Card className="w-full rounded-lg">
                    <CardContent className="p-4 md:p-8">
                      <div className="flex flex-col items-start gap-3.5">
                        <div className="flex items-center gap-2.5 w-full">
                          <div className="flex-1 [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-lg md:text-xl leading-5 [direction:rtl]">
                            שאלה 2: איזה נושאים רלוונטיים ללמידה עבור ילד 1?
                          </div>
                        </div>

                        <div className="flex flex-col items-start gap-2 w-full">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start gap-2 py-1 w-full">
                            {learningTopics.map((topic) => (
                              <div
                                key={topic.id}
                                className={`flex items-start gap-2.5 px-3 py-3 md:py-4 flex-1 rounded-2xl border border-solid border-[#e1e1e1] cursor-pointer ${
                                  topic.selected
                                    ? "[background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                                    : "bg-white"
                                }`}
                                onClick={() => handleLearningTopicClick(topic.id)}
                              >
                                {topic.selected && (
                                  <CheckIcon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                                )}
                                <div
                                  className={`flex-1 self-stretch [font-family:'Inter',Helvetica] font-normal text-sm md:text-base leading-6 whitespace-nowrap [direction:rtl] ${
                                    topic.selected
                                      ? "text-white"
                                      : "text-[#1d1d1d]"
                                  }`}
                                >
                                  {topic.name}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Next button */}
                  <Button className="w-full py-4 md:py-5 px-6 md:px-8 bg-[#4659f7] rounded-[78px] text-white text-sm md:text-base">
                    {isLoading ? (
                      <div className="flex justify-center items-center">
                        <div className="animate-spin rounded-full h-4 w-4 md:h-5 md:w-5 border-t-2 border-b-2 border-white"></div>
                      </div>
                    ) : (
                      "הבא"
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Right side background image */}
          <div className="hidden lg:block w-full lg:w-[50%] h-full bg-[url('/parent/form-bg1.svg')] bg-cover bg-center" />
        </div>
      </div>
  );
}
