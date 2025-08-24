import { CalendarIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import KidDetails2 from "./Kiddetails2";
import { useDispatch } from "react-redux";
import { addChild } from "../../store/module/auth/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export default function KidDetails() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const {user, accessToken} = location.state || {};

  console.log("User:", user);
  console.log("User steps:", user?.steps?.profileStep);


  useEffect(() => {

    let registrationStep = user?.steps?.profileStep;

    if(user?.steps == null){
      return ;
    }else if (registrationStep) {
      registrationStep = registrationStep + 1;
      console.log("Redirecting to step:", registrationStep);
      // Redirect to the appropriate component based on the step
      navigate(`/update-child/${registrationStep}`);
    }
  }, [navigate]);


  // Data for child tabs
  const [childTabs, setChildTabs] = useState([
    { id: 1, name: "ילד 1", active: true },
  ]);

  const handleChildTabClick = (id) => {
    setChildTabs(
      childTabs.map((tab) =>
        tab.id === id ? { ...tab, active: true } : { ...tab, active: false }
      )
    );
  };

  // Data for progress steps
  const [progressSteps, setProgressSteps] = useState([
    { id: 1, name: "פרטי הורה", active: true },
    { id: 2, name: "פרטי הילדים", active: false },
  ]);

  const handleProgressSteps = (id) => {
    setProgressSteps(
      progressSteps.map((step) =>
        step.id === id ? { ...step, active: true } : { ...step, active: false }
      )
    );
  };

  const [isSubmit, setIsSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
    setIsLoading(true)
    const data = formData.map((item) => ({
      name: item.name,
      dob: item.dob,
      contactType: item.contactType,
      contactValue: item.contactValue
    }))
    const payload = {
      children: data
    }
    console.log(payload)
    dispatch(addChild(payload))
      .unwrap()
      .then((res) => {
        console.log("response:", res);
        setIsLoading(false);
        toast.success("הרשמה בוצעה בהצלחה");
      })
      .catch((error) => {
        console.log("error:", error);
        setIsLoading(false);
        setIsSubmit(false);
        toast.error("הרשמה נכשלה");
      });
  };

  const [formData, setFormData] = useState(
    childTabs.map((child) => ({
      id: child.id,
      name: "",
      dob: "",
      contactType: "phone",
      contactValue: "",
    }))
  );

  const handleChange = (e, childId) => {
    const { name, value } = e.target;
    setFormData(prevData =>
      prevData.map(item =>
        item.id === childId
          ? { ...item, [name]: value }
          : item
      )
    );
  };

  const handlecontactTypeChange = (childId, method) => {
    setFormData(prevData =>
      prevData.map(item =>
        item.id === childId
          ? { ...item, contactType: method }
          : item
      )
    );
  };

  const addNewChild = () => {
    const newId = Math.max(...childTabs.map(tab => tab.id)) + 1;
    setChildTabs([
      { id: newId, name: `ילד ${newId}`, active: true },
      ...childTabs.map(tab => ({ ...tab, active: false }))
    ]);
    setFormData([
      {
        id: newId,
        name: "",
        dob: "",
        contactType: "phone",
        contactValue: "",
      },
      ...formData
    ]);
  };

  return (
    <div className="w-full min-h-screen bg-[#f6f7ff] flex items-center justify-center">
      {isSubmit && !isLoading ? (
        <KidDetails2 />
      ) : (
        <div className="w-full min-h-screen flex items-center relative">
          {/* Left Content Section */}
          <div className="w-1/2 h-full flex items-center justify-center p-8">
            <div className="max-w-[592px] w-full flex flex-col gap-8">
              {/* Header Section */}
              <div className="flex flex-col items-end gap-4 w-full">
                <h1 className="text-[40px] leading-[48px] text-[#1d1d1d] font-['Secular_One'] text-right">
                  פרטים לילדים
                </h1>

                {/* Tabs Section */}
                <Tabs defaultValue="1" dir="rtl" className="w-full">
                  <TabsList className="flex flex-row-reverse gap-2 w-full bg-transparent p-0 h-auto">
                    {childTabs.map((tab, index) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id.toString()}
                        className={`flex-1 px-6 py-3 rounded-[70px] transition-all ${
                          tab.active
                            ? "bg-[#4659f7] text-white"
                            : "bg-white text-black border border-[#eaecf0]"
                        }`}
                        onClick={() => handleChildTabClick(tab.id)}
                      >
                        <span className="text-base">
                          {`ילד ${childTabs.length - index}`}
                        </span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Form Section */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
                {childTabs.map((tab) => (
                  <div key={tab.id} className={`flex flex-col items-end gap-5 relative self-stretch w-full flex-[0_0_auto] ${!tab.active ? 'hidden' : ''}`}>
                    {formData.filter(item => item.id === tab.id).map((item) => (
                      <div key={item.id} className="flex flex-col items-end gap-5 relative self-stretch w-full flex-[0_0_auto]">
                        {/* Name Field */}
                        <div className="flex items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="flex flex-col h-[81px] items-end gap-1 relative flex-1 grow">
                            <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#6d6d6d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                              שם
                            </label>
                            <Input
                              placeholder="שם מלא"
                              className="flex items-center justify-end gap-2 px-6 py-6 relative self-stretch w-full bg-[#ffffff] rounded-[88px] border border-solid [direction:rtl] border-[#eaecf0]"
                              name="name"
                              value={item.name}
                              onChange={(e) => handleChange(e, item.id)}
                            />
                          </div>
                        </div>

                        {/* Date of Birth Field */}
                        <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-end gap-1 relative">
                          <label className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#6d6d6d] text-sm tracking-[0] leading-[21px] text-right">
                            תאריך לידה
                          </label>
                          <div className="relative w-full">
                            <input
                              type="date"
                              name="dob"
                              value={item.dob}
                              onChange={(e) => handleChange(e, item.id)}
                              className="w-full px-6 py-4 rounded-[88px] border border-[#eaecf0] bg-white text-right appearance-none focus:ring-2 focus:ring-[#4659f7] focus:border-transparent [direction:rtl]"
                              placeholder="dd-mm-yyyy"
                            />
                            <CalendarIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                          </div>
                        </div>

                        {/* Contact Method Toggle */}
                        <div className="flex items-center justify-end gap-2 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="inline-flex flex-col items-end justify-center gap-0.5 relative flex-[0_0_auto]">
                            <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-sm tracking-[0] leading-5 [direction:rtl]">
                              טלפון
                            </div>
                          </div>
                          <Switch
                            className="relative w-8 h-5 bg-[#ea0037] rounded-[4000px] overflow-hidden data-[state=checked]:bg-[#ea0037]"
                            checked={item.contactType === "email"}
                            onCheckedChange={(checked) => handlecontactTypeChange(item.id, checked ? "email" : "phone")}
                          />
                          <div className="inline-flex flex-col items-end justify-center gap-0.5 relative flex-[0_0_auto]">
                            <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-sm tracking-[0] leading-5 [direction:rtl]">
                              אימייל
                            </div>
                          </div>
                        </div>

                        {/* Contact Value Field */}
                        <div className="flex items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="flex items-center gap-4 relative flex-1 grow">
                            <div className="flex-1 grow flex flex-col items-start gap-1 relative">
                              <label className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#6d6d6d] text-sm tracking-[0] leading-[21px] [direction:rtl]">
                                {item.contactType === "phone" ? "מספר טלפון" : "כתובת אימייל"}
                              </label>
                              <Input
                                placeholder={item.contactType === "phone" ? "הכנס מספר טלפון" : "example@gmail.com"}
                                className="flex items-center gap-2 px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-[#ffffff] rounded-[98px] border border-solid border-[#eaecf0] text-right"
                                name="contactValue"
                                value={item.contactValue}
                                onChange={(e) => handleChange(e, item.id)}
                                type={item.contactType === "phone" ? "tel" : "email"}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full py-5 bg-[#4659f7] rounded-[78px] text-lg font-medium hover:bg-[#3445e0] transition-colors"
                >
                  {isLoading ? (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    </div>
                  ) : (
                    "המשך"
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="w-1/2 h-screen fixed top-0 right-0">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: "url('/parent/kid-details1.png')" }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}
