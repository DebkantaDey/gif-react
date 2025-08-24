// import { AccordionTrigger } from '@radix-ui/react-accordion'
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import {
  ClockIcon,
  StarIcon,
  SquareChevronUp,
  ShoppingBagIcon,
  SearchIcon,
  ArrowLeftIcon,
  BellIcon,
  ArrowRightIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import { Avatar } from "../../components/ui/avatar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { handleCheckoutSession } from "../../store/module/auth/authSlice";

export default function Payment() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const courseItems = [
    {
      id: 1,
      title: "קריאה והגיה למתקדמים",
      teacher: "אבשלום קור",
      originalPrice: "₪150",
      price: "₪120",
      duration: "45 דקות",
      time: "09:00 בבוקר",
      rating: "4.4",
      image: "/img-4.png",
      teacherImage: "/img-5.png",
    },
    {
      id: 2,
      title: "קריאה והגיה למתקדמים",
      teacher: "אבשלום קור",
      originalPrice: "₪150",
      price: "₪120",
      duration: "45 דקות",
      time: "09:00 בבוקר",
      rating: "4.4",
      image: "/img-4.png",
      teacherImage: "/img-5.png",
    },
    {
      id: 3,
      title: "קריאה והגיה למתקדמים",
      teacher: "אבשלום קור",
      originalPrice: "₪150",
      price: "₪120",
      duration: "45 דקות",
      time: "09:00 בבוקר",
      rating: "4.4",
      image: "/img-4.png",
      teacherImage: "/img-5.png",
    },
  ];

  const paymentOptions = [
    {
      id: "premium",
      label: "מנוי פרימיום (20% הנחה לכל שיעור)",
      selected: false,
    },
    {
      id: "single",
      label: "שיעור בודד",
      selected: true,
    },
  ];

  // Credit card options data
  const cardOptions = [
    { id: "card1", image: "/parent/image 588254950.svg" },
    { id: "card2", backgroundImage: "/parent/2.svg" },
    { id: "card3", backgroundImage: "/parent/3.svg" },
    { id: "card4", backgroundImage: "/parent/4.svg" },
  ];
  const [isLoading, setIsLoading] = useState(false)


  const [planId, setPlanId] = useState(null)
  useEffect(() => {
    const planData = async () => {
      const res = await axios.get(`${axios.defaults.baseURL}plan`)
      console.log(res.data)
      setPlanId(res.data[0]._id)
    }
    planData()
  }, [])

  const handlePayment = async () => {
    setIsLoading(true)
    console.log(planId)
    try {
      const res = await dispatch(handleCheckoutSession(planId)).unwrap()
      console.log("response", res)
      if (res.data.data.url) {
        window.open(res.data.data.url, '_blank')
      }
      toast.success("התשלום בוצע בהצלחה")
      setIsLoading(false)
    }
    catch (err) {
      toast.error(err)
      setIsLoading(false)
    }

  }
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="w-full bg-[#4659f7] sticky top-0 z-50">
        <nav className="flex flex-wrap items-center justify-between py-4 px-4 lg:px-6 w-full">
          {/* Left Side */}
          <div className="flex items-center gap-2 order-2 md:order-1">
            {/* User Avatar */}
            <Avatar className="w-10 h-10 md:w-12 md:h-12 border border-solid border-[#e1e1e1]">
              <img src="/parent/image.svg" alt="User profile" className="w-full h-full object-cover" />
            </Avatar>

            {/* Icons and Search */}
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <div className="relative">
                {/* ...existing notification bell code... */}
              </div>

              {/* Shopping Bag */}
              <div className="relative">
                {/* ...existing shopping bag code... */}
              </div>

              {/* Search Input - Hide on mobile */}
              <div className="hidden md:flex items-center bg-white rounded-full px-3 py-2.5 w-[200px]">
                <SearchIcon className="w-5 h-[20.57px]" />
                <Input
                  className="text-right border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#a9a9a9] text-sm"
                  placeholder="חפש כאן"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="flex items-center gap-3 order-1 md:order-2">
            <h1 className="text-white text-xl md:text-2xl font-normal">עגלה</h1>
            <ArrowRightIcon className="w-6 h-6 md:w-7 md:h-7 text-white" />
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row">
        {/* Left Section - Order Details */}
        <div className="w-full lg:w-1/2 p-4 lg:p-8 bg-neutral-100">
          <div className="max-w-2xl mx-auto">
            {/* Order Details Card */}
            <Card className="bg-neutral-100 rounded-[20px] border-0 mb-6">
              {/* ...existing order details content with responsive classes... */}
            </Card>

            {/* Course Items */}
            <div className="space-y-4">
              {courseItems.map((item) => (
                <Card
                  key={item.id}
                  className="flex flex-col md:flex-row gap-4 p-4 bg-white rounded-2xl"
                >
                  {/* Course Image */}
                  <div
                    className="w-full md:w-[120px] h-[200px] md:h-[118px] rounded-lg bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />

                  {/* Course Details */}
                  <div className="flex-1 space-y-4">
                    {/* ... existing course details with responsive classes ... */}
                  </div>
                </Card>
              ))}
            </div>

            {/* Coupon Section */}
            <div className="flex flex-col md:flex-row gap-4 mt-6">
              <Button className="w-full md:w-auto order-2 md:order-1">
                החל
              </Button>
              <Input
                className="flex-1 order-1 md:order-2 text-right"
                defaultValue="#EREER23"
              />
            </div>

            {/* Order Summary */}
            <div className="mt-8 space-y-4">
              {/* ... existing order summary with responsive classes ... */}
            </div>

            {/* Checkout Button */}
            <Button
              className="w-full mt-8 h-14 text-lg font-bold"
              onClick={handlePayment}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white" />
              ) : (
                "המשך לתשלום"
              )}
            </Button>
          </div>
        </div>

        {/* Right Section - Payment Details */}
        <div className="w-full lg:w-1/2 p-4 lg:p-8 bg-white">
          <div className="max-w-2xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex justify-end items-center gap-2 mb-6">
              {/* ... existing breadcrumb content ... */}
            </div>

            {/* Payment Options */}
            <div className="space-y-6">
              <h2 className="text-2xl font-normal text-right">פרטי תשלום</h2>

              <RadioGroup defaultValue="single" className="space-y-4">
                {/* Payment Options Cards */}
                {paymentOptions.map((option) => (
                  <div
                    key={option.id}
                    className="p-4 md:p-5 border rounded-xl"
                  >
                    {/* ... existing payment option content ... */}
                  </div>
                ))}
              </RadioGroup>

              {/* Credit Card Form */}
              <div className="space-y-6">
                {/* Card Selection */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {cardOptions.map((card) => (
                    <div
                      key={card.id}
                      className="aspect-[2/1] rounded-lg border"
                    >
                      {/* ... existing card option content ... */}
                    </div>
                  ))}
                </div>

                {/* Card Details Form */}
                <div className="space-y-4">
                  {/* Card Number */}
                  <div className="w-full">
                    {/* ... existing card number input ... */}
                  </div>

                  {/* Bottom Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* ... existing card detail inputs ... */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
