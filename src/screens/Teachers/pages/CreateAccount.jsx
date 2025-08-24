import React, { useState, useEffect, useRef } from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { FiFileText } from 'react-icons/fi'
import { teacherRegisterStepOne, teacherRegisterStepThree, teacherRegisterStepTwo, fetchUserDetails} from "../../../store/module/auth/authSlice";

const ProfessionalDetails = () => {
  const [isLoading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState(1);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const location = useLocation();
  const accessToken = location.state?.accessToken;
  const step = location.state?.step;
  const [videoURLToAPI, setVideoURLToAPI] = useState(null);

  const [education, setEducation] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [gradeLevels, setGradeLevels] = useState([]);
  const [showGradeDropdown, setShowGradeDropdown] = useState(false);
  const [showSBTN, setShowSBTN] = useState(false);
  const gradeDropdownRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [formErrors, setFormErrors] = useState({});

  const fileInputRef = useRef(null);

  const dispatch = useDispatch();

  console.log("accessToken", accessToken)
  console.log("step", step)

  const [tabsCompleted, setTabsCompleted] = useState({
    1: false,
    2: false,
    3: false
  });

  const navigate = useNavigate();
  const completeCurrentTab = () => {
    setTabsCompleted({
      ...tabsCompleted,
      [activeTab]: true
    });

    if (activeTab < 3) {
      setActiveTab(activeTab + 1);
    }
  };

  const handleGradeChange = (grade) => {
    if (gradeLevels.includes(grade)) {
      setGradeLevels(gradeLevels.filter(g => g !== grade));
    } else {
      setGradeLevels([...gradeLevels, grade]);
    }
  };

  const gradeOptions = [
    { value: "6th", label: "כיתה ו׳ (6th)" },
    { value: "7th", label: "כיתה ז׳ (7th)" },
    { value: "8th", label: "כיתה ח׳ (8th)" },
    { value: "9th", label: "כיתה ט׳ (9th)" },
    { value: "10th", label: "כיתה י׳ (10th)" }
  ];

  // Function to handle step one submission
  const handleStepOneSubmit = async () => {
    try {
      setLoading(true)
      const resultAction = await dispatch(
        teacherRegisterStepOne({
          education,
          experienceYears,
          gradeLevels,
          accessToken
        })
      ).unwrap()
        .then((res) => {
          setLoading(false)
          completeCurrentTab(); // move to step 2
        })

      // if (teacherRegisterStepOne.fulfilled.match(resultAction)) {
      //   completeCurrentTab(); // move to step 2
      // } else {
      //   // Handle errors if needed
      //   console.error('Step 1 failed:', resultAction.payload);
      // }
    } catch (error) {
      console.error('Unexpected error:', error);
      setLoading(false)
    }
  };

  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]); // Append files
  };

  console.log("files", files)

  // Function to handle step two submission
  const handleStepTwoSubmit = async () => {
    try {
      setLoading(true)
      const resultAction = await dispatch(
        teacherRegisterStepTwo({
          files,
          accessToken
        })
      ).unwrap()
        .then((res) => {
          setLoading(false)
          completeCurrentTab();
        })

    } catch (error) {
      console.error('Unexpected error:', error);
      setLoading(false)
    }
  };

  const handleStepThreeSubmit = async () => {
    try {
      setLoading(true)
      const resultAction = await dispatch(
        teacherRegisterStepThree({
          file: videoURLToAPI,
          accessToken
        })
      ).unwrap()
        .then((res) => {
          setLoading(false)
          completeCurrentTab()
          localStorage.setItem("accessToken",accessToken);
           dispatch(fetchUserDetails(accessToken)).unwrap().then((fetchRes) => {
             localStorage.setItem(
               "userDetails",
               JSON.stringify(fetchRes?.data?.data?.user)
             );
             navigate("/teacher/profile-review")
           })
          // window.location.reload() 
        })

    } catch (error) {
      console.error('Unexpected error:', error);
      setLoading(false)
    }
  };

  // Inside the component body
  useEffect(() => {
    if (step === 1) {
      setTabsCompleted(prev => ({ ...prev, 1: true }));
      setActiveTab(2);
    }
    else if (step === 2) {
      setTabsCompleted(prev => ({ ...prev, 1: true, 2: true }));
      setActiveTab(3);
    }
  }, [step]);


  // Video recording setup start

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunks = useRef([]);
  const [videoURL, setVideoURL] = useState(null);
  const [recording, setRecording] = useState(false);
  const [stream, setStream] = useState(null); // <-- new addition

  const createMirroredStream = (stream) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const video = document.createElement('video');
    video.srcObject = stream;
    
    canvas.width = 1280;  // Match your desired width
    canvas.height = 720;  // Match your desired height
    
    video.play();
    
    const outputStream = canvas.captureStream();
    const audioTrack = stream.getAudioTracks()[0];
    if (audioTrack) {
      outputStream.addTrack(audioTrack);
    }
    
    setInterval(() => {
      ctx.save();
      // Don't mirror the recording
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.restore();
    }, 1000 / 30); // 30 FPS
    
    return outputStream;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }, 
        audio: true 
      });
      
      // Set the original stream for preview (will be mirrored with CSS)
      setStream(stream);
      videoRef.current.srcObject = stream;
      
      // Create an unmirrorred stream for recording
      const recordingStream = createMirroredStream(stream);
      
      const mediaRecorder = new MediaRecorder(recordingStream);
      mediaRecorderRef.current = mediaRecorder;
      recordedChunks.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunks.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoURL(url);
        setVideoURLToAPI(blob);
        setRecording(false);
        setStream(null);
      };

      mediaRecorder.start();
      setRecording(true);
      setVideoURL(null);
      setVideoURLToAPI(null);
    } catch (err) {
      console.error("Failed to start video recording:", err);
    }
  };

  const stopRecording = () => {
    const mediaRecorder = mediaRecorderRef.current;
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setRecording(false);
    setStream(null);
  };

  const [progress, setProgress] = useState(0);

  // useEffect(() => {
  //   let interval;
  //   if (showVideoModal && recording) {
  //     let seconds = 0;
  //     interval = setInterval(() => {
  //       seconds += 1;
  //       setProgress((seconds / 60) * 100);
  //       if (seconds >= 60) {
  //         clearInterval(interval);
  //         stopRecording(); // optional: stop recording after 60s
  //       }
  //     }, 1000);
  //   } else {
  //     setProgress(0);
  //   }

  //   return () => clearInterval(interval);
  // }, [showVideoModal, recording]); // ✅ fixed dependencies

  // Video recording setup end

  const validateStepOne = () => {
    const errors = {};
    if (!education) errors.education = "חובה לבחור חינוך";
    if (!experienceYears) errors.experienceYears = "חובה לבחור שנות ניסיון";
    if (gradeLevels.length === 0) errors.gradeLevels = "חובה לבחור לפחות כיתה אחת";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStepTwo = () => {
    const errors = {};
    if (files.length === 0) errors.files = "חובה להעלות לפחות קובץ אחד";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStepThree = () => {
    const errors = {};
    if (!videoURLToAPI) errors.video = "חובה להעלות וידאו";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleTabChange = (tabNumber) => {
    if (tabNumber < activeTab) {
      // Allow going back to previous tabs
      setActiveTab(tabNumber);
      return;
    }

    // Validate current tab before proceeding
    let canProceed = false;
    switch (activeTab) {
      case 1:
        canProceed = validateStepOne();
        break;
      case 2:
        canProceed = validateStepTwo();
        break;
      case 3:
        canProceed = validateStepThree();
        break;
      default:
        canProceed = false;
    }

    if (canProceed) {
      setActiveTab(tabNumber);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 1:
        return (
          <div className="space-y-5">
            {tabsCompleted[1] ? (
              <div className="">
                <div className="flex justify-between items-center">
                  {/* <button 
                    onClick={() => setTabsCompleted({...tabsCompleted, 1: false})}
                    className="text-[#4659F7] text-sm font-medium"
                  >
                    ערוך
                  </button> */}
                  {/* <div className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="font-medium text-gray-800">פרטים מקצועיים הושלמו</p>
                  </div> */}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="relative text-right">
                  <label className="block mb-1 text-sm text-[#0B0F2F]">בחר את החינוך שלך</label>
                  <div className="relative">
                    <select
                      className={`appearance-none w-full bg-white border ${formErrors.education ? 'border-red-500' : 'border-gray-300'} rounded-full py-3 px-5 pr-10 text-right text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                    >
                      <option value="" disabled>תעודת/תואר/תואר בהוראה</option>
                      <option>BBA</option>
                      <option>B-tech</option>
                      <option>BCOM</option>
                      <option>BA</option>
                      <option>MCOM</option>
                      <option>M-tech</option>
                      <option>MBA</option>
                      <option>MA</option>
                      <option>PHD</option>
                    </select>
                    <ChevronDownIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                  {formErrors.education && (
                    <p className="text-red-500 text-sm mt-1 text-right">{formErrors.education}</p>
                  )}
                </div>
                <div className="relative text-right">
                  <label className="block mb-1 text-sm text-[#0B0F2F]">כמה שנים של ניסיון בהוראה יש לך?</label>
                  <div className="relative">
                    <select
                      className={`appearance-none w-full bg-white border ${formErrors.experienceYears ? 'border-red-500' : 'border-gray-300'} rounded-full py-3 px-5 pr-10 text-right text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                    >
                      <option value="" disabled>בחר שנים</option>
                      {Array.from({ length: 30 }, (_, i) => 
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      )}
                    </select>
                    <ChevronDownIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                  {formErrors.experienceYears && (
                    <p className="text-red-500 text-sm mt-1 text-right">{formErrors.experienceYears}</p>
                  )}
                </div>
                <div className="relative text-right">
                  <label className="block mb-1 text-sm text-[#0B0F2C]">בחר את רמות הכיתה שאתה רוצה ללמד</label>
                  <div className="relative" ref={gradeDropdownRef} dir="rtl">
                    <div
                      onClick={() => setShowGradeDropdown(!showGradeDropdown)}
                      className={`appearance-none w-full bg-white border ${formErrors.gradeLevels ? 'border-red-500' : 'border-gray-300'} rounded-full py-3 px-5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer min-h-[48px] flex items-center relative`}
                      style={{ direction: 'rtl' }}
                    >
                      {gradeLevels.length > 0 ? (
                        <div className="flex flex-wrap gap-2 w-full" style={{ direction: 'rtl' }}>
                          <div className="flex flex-wrap gap-2 justify-start w-full">
                            {gradeLevels.map((grade) => (
                              <span
                                key={grade}
                                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                              >
                                {gradeOptions.find(opt => opt.value === grade)?.label}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleGradeChange(grade);
                                  }}
                                  className="mr-2 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-blue-200"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-500 w-full text-right">בחר כיתות</span>
                      )}
                      <ChevronDownIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    </div>
                    {showGradeDropdown && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto text-right" dir="rtl">
                        {gradeOptions.map((option) => (
                          <div
                            key={option.value}
                            onClick={() => handleGradeChange(option.value)}
                            className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-right ${
                              gradeLevels.includes(option.value) ? 'bg-blue-50' : ''
                            }`}
                            style={{ direction: 'rtl' }}
                          >
                            <div className="flex items-center justify-between" style={{ direction: 'rtl' }}>
                              <span className="[direction:rtl]">{option.label}</span>
                              {gradeLevels.includes(option.value) && (
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {formErrors.gradeLevels && (
                      <p className="text-red-500 text-sm mt-1 text-right">{formErrors.gradeLevels}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleStepOneSubmit}
                  className="w-full bg-[#4659F7] text-white py-3 rounded-xl font-bold hover:bg-[#3A4CD8] transition"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    </div>
                  ) : "הבא"}
                </button>
              </div>
            )}
          </div>
        );
      case 2:
        return (
          <div className="space-y-5">
            {tabsCompleted[1] && !tabsCompleted[2] && (
              <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setActiveTab(1)}
                    className="text-[#4659F7] text-sm font-medium"
                  >
                    ערוך
                  </button>
                  <div className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="font-medium text-gray-800">פרטים מקצועיים הושלמו</p>
                  </div>
                </div>
              </div>
            )}

            {tabsCompleted[2] ? (
              <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setTabsCompleted({ ...tabsCompleted, 2: false })}
                    className="text-[#4659F7] text-sm font-medium"
                  >
                    ערוך
                  </button>
                  <div className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="font-medium text-gray-800">העלאת תעודות הושלמו</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-8">
                  <div className="flex flex-col items-center gap-4" style={{cursor: 'pointer'}}>
                    <div className="bg-[#FFF0EF] rounded-full p-4" onClick={handleIconClick}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      multiple
                      accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
                      className="hidden"
                    />
                    <p className="font-semibold">גרור ושחרר</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-[40px]">
                  {files.map((file, index) => {
                    const isImage = file.type.startsWith('image/');
                    const fileURL = URL.createObjectURL(file);

                    return (
                      <div key={index} className="relative rounded-lg border border-gray-200 p-3">
                        {isImage ? (
                          <img src={fileURL} alt={file.name} className="w-full h-[100px] object-cover" />
                        ) : (
                          <FiFileText className="w-8 h-8 text-red-500" />
                        )}
                        <div className="text-right mt-2">
                          <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-left text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
                            <button
                              className="text-red-500 flex items-center justify-center bg-[#FFE6E6] h-[26px] w-[30px] rounded-full"
                              onClick={() => {
                                setFiles((prev) => prev.filter((_, i) => i !== index));
                              }}
                            >
                              <img src="/delete.svg" className="w-4 h-4" alt="Remove" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button onClick={handleStepTwoSubmit} className="w-full bg-[#4659F7] text-white py-3 rounded-xl font-bold hover:bg-[#3A4CD8] transition" type="submit">
                  {isLoading ? <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  </div> : " הבא"}
                </button>
              </>
            )}
          </div>
        );
      case 3:
        return (
          <div className="space-y-5">
            {tabsCompleted[1] && tabsCompleted[2] && !tabsCompleted[3] && (
              <>
                <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => setActiveTab(1)}
                      className="text-[#4659F7] text-sm font-medium"
                    >
                      ערוך
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="bg-green-100 rounded-full p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="font-medium text-gray-800">פרטים מקצועיים הושלמו</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => setActiveTab(2)}
                      className="text-[#4659F7] text-sm font-medium"
                    >
                      ערוך
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="bg-green-100 rounded-full p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="font-medium text-gray-800">העלאת תעודות הושלמו</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {tabsCompleted[3] ? (
              <div className="mb-4">
                <div className="">
                  {videoURL ? (
                    <div style={{ marginTop: '10px' }}>
                      <h4>Recorded Video:</h4>
                      <video src={videoURL} controls style={{ width: '100%', maxWidth: 500 }} />
                      <br />
                      <a href={videoURL} download="recorded-video.webm">Download Video</a>
                    </div>
                  ) : (
                    <img src="/video_img.jpg" alt="" />
                  )}

                  <button
                    onClick={handleStepThreeSubmit}
                    className="w-full bg-[#4659F7] mt-[90px] text-white py-3 rounded-[30px] font-bold hover:bg-[#3A4CD8] transition"
                  >
                    {isLoading ? <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    </div> : " הבא"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {tabsCompleted[3] ? (
                  <div className="rounded-lg overflow-hidden mb-8">
                    <div className="relative">
                      <img
                        src="/video_img.jpg"
                        alt="Teacher introduction"
                        className="w-full rounded-t-lg"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button className="bg-red-500 rounded-full h-12 w-12 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-b-lg border border-gray-200">
                      <div className="flex justify-between items-center mb-4">
                        <button
                          onClick={() => setShowVideoModal(true)}
                          className="bg-[#4659F7] text-white px-6 py-2 rounded-full cursor-pointer hover:bg-[#3A4CD8] text-sm"
                        >
                          הקלט וידאו
                        </button>
                        <button className="text-red-500 flex items-center justify-center bg-[#FFE6E6] h-[26px] w-[30px] rounded-full">
                          <img src="/delete.svg" className="w-4 h-4" alt="" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-500">פורמטים מותרים: MP4, MOV, AVI (עד 200 מגה)</p>
                        <div className="flex items-center gap-2">
                          <div className="h-2 bg-gray-200 w-[120px] rounded-full">
                            <div className="h-full bg-red-500 w-[100%] rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-8">
                    <div className="flex flex-col items-center gap-4">
                      <div className="bg-[#FFF0EF] rounded-full p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                      </div>
                      <p className="font-semibold">הוסף סרטון קצר המציג את עצמך כמורה</p>
                      <button
                        onClick={() => setShowVideoModal(true)}
                        className="bg-[#4659F7] text-white px-6 py-2 rounded-full cursor-pointer hover:bg-[#3A4CD8]"
                      >
                        הקלט וידאו
                      </button>
                      <p className="text-xs text-gray-500">פורמטים מותרים: MP4, MOV, AVI (עד 200 מגה)</p>
                    </div>
                  </div>
                )}

                {showSBTN && (
                  <button
                    onClick={completeCurrentTab}
                    className="w-full bg-[#4659F7] text-white py-3 rounded-xl font-bold hover:bg-[#3A4CD8] transition mb-[40px]"
                  >
                    סיום
                  </button>
                )}
              </>
            )}
          </div>
        );
    }
  };

  // Video recording modal
const VideoRecordingModal = () => {
  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center ${showVideoModal ? '' : 'hidden'}`}>
      <div className="bg-white rounded-lg w-[800px] max-w-[90%] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <button onClick={() => setShowVideoModal(false)} className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-xl font-bold text-right">הקלט את עצמך</h2>
          <div className="w-6"></div>
        </div>

        <p className="text-center py-2 px-4">אתה יכול להקליט וידאו עד 60 שניות</p>

        <div className="p-4 flex flex-col items-center">
          <div className="relative w-[640px] h-[360px] bg-gray-100 rounded-lg overflow-hidden mb-4">
            {!recording && !videoURL && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-gray-500 text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  <p>Click 'Start Recording' to begin</p>
                </div>
              </div>
            )}
            
            {recording && (
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Recording
              </div>
            )}

            {videoURL ? (
              <video 
                src={videoURL}
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}  // Preview remains mirrored
              />
            )}
          </div>

          <div className="text-center space-y-4">
            {!videoURL ? (
              <button
                onClick={recording ? stopRecording : startRecording}
                className={`px-8 py-2 rounded-full font-medium transition-colors ${
                  recording 
                    ? 'bg-gray-600 hover:bg-gray-700 text-white' 
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                {recording ? 'Stop Recording' : 'Start Recording'}
              </button>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      setVideoURL(null);
                      setVideoURLToAPI(null);
                      setStream(null);
                    }}
                    className="px-8 py-2 rounded-full font-medium bg-gray-200 hover:bg-gray-300"
                  >
                    Record Again
                  </button>
                  <button
                    onClick={() => {
                      setShowVideoModal(false);
                      completeCurrentTab(); // This will apply the changes directly
                      setShowSBTN(true); // Show the "Use This Recording" button
                    }}
                    className="px-8 py-2 rounded-full font-medium bg-green-500 hover:bg-green-600 text-white"
                  >
                    Use This Recording
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

  // Add this useEffect after your other hooks, inside ProfessionalDetails
  useEffect(() => {
    if (recording && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [recording, stream]);

  // Add this useEffect for handling clicks outside the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (gradeDropdownRef.current && !gradeDropdownRef.current.contains(event.target)) {
        setShowGradeDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex h-screen font-sans">
      <div className="w-full md:w-1/2 bg-[#FAF8F7] flex flex-col justify-center px-4 md:px-40">
        <h1 className="text-3xl font-bold text-[#0B0F2F] mb-3 text-right">
          {activeTab === 1 ? "פרטים מקצועיים" : activeTab === 2 ? "העלאת תעודות" : "וידאו הכרות"}
        </h1>
        <p className="text-gray-600 mb-6 text-right">
          הירשמו בקלות ובמהירות, והפכו למורים ב-GIF עוד היום!
        </p>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-10 border-b">
          <div
            // onClick={() => handleTabChange(3)}
            className={`flex-1 text-center ${activeTab === 3 ? 'text-[#FF385C] border-b-2 border-[#FF385C]' : 'text-gray-400'} font-semibold cursor-pointer pb-2`}
          >
            <div className="flex items-center justify-center gap-2">
              <span>וידאו הכרות</span>
              <span className={`text-xs border rounded-full w-5 h-5 inline-flex items-center justify-center ${activeTab === 3 ? 'border-[#FF385C]' : ''}`}>3</span>
            </div>
          </div>
          <div
            // onClick={() => handleTabChange(2)}
            className={`flex-1 text-center ${activeTab === 2 ? 'text-[#FF385C] border-b-2 border-[#FF385C]' : 'text-gray-400'} font-semibold cursor-pointer pb-2`}
          >
            <div className="flex items-center justify-center gap-2">
              <span>העלאת תעודות</span>
              <span className={`text-xs border rounded-full w-5 h-5 inline-flex items-center justify-center ${activeTab === 2 ? 'border-[#FF385C]' : ''}`}>2</span>
            </div>
          </div>
          <div
            // onClick={() => handleTabChange(1)}
            className={`flex-1 text-center ${activeTab === 1 ? 'text-[#FF385C] border-b-2 border-[#FF385C]' : 'text-gray-400'} font-semibold cursor-pointer pb-2`}
          >
            <div className="flex items-center justify-center gap-2">
              <span>פרטים אישיים</span>
              <span className={`text-xs border rounded-full w-5 h-5 inline-flex items-center justify-center ${activeTab === 1 ? 'border-[#FF385C]' : ''}`}>1</span>
            </div>
          </div>
        </div>

        {renderContent()}
      </div>

      {/* Right Section - Image */}
      <div className="w-1/2 relative bg-[#FFF0EF] hidden md:flex justify-center items-center">
        <div className="absolute w-[480px] h-[480px] bg-gradient-to-br from-orange-400 to-red-500 rounded-full -z-10" />
        <img src="/signup.svg" alt="Businessman" className="z-10 w-1/2 h-auto object-contain" />

        <div className="absolute bottom-10 w-1/2 flex justify-between items-center px-10">
          {[1, 2, 3].map((step) => (
            <div key={step} className={`w-20 h-1 rounded-full ${activeTab === step ? 'bg-red-500' : 'bg-[#F0C3C3]'}`} />
          ))}
        </div>
      </div>

      {/* Video Recording Modal */}
      {showVideoModal && <VideoRecordingModal />}
    </div>
  );
}

export default ProfessionalDetails
