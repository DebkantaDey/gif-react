import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function PaymentSuccess() {
    const navigate = useNavigate()
    useEffect(() => {
        const userDetails = localStorage.getItem('userDetails')
        const id = JSON.parse(userDetails).id
        console.log(id)
        const token = localStorage.getItem('accessToken')
        const getInvoice = async () => {
            const res = await axios.get(`${axios.defaults.baseURL}invoice/user/${id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )
            console.log(res)
            if (res.status === 200) {
                navigate('/parent/invoices')
            }
        }
        getInvoice()
    }, [])
    return (
        <div className="min-h-screen bg-white">
            {/* Main Container */}
            <div className="w-full min-h-screen flex items-center justify-center p-4 md:p-6 lg:p-8">
                {/* Content Card */}
                <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    {/* Loading Animation Container */}
                    <div className="flex flex-col items-center justify-center gap-6 md:gap-8">
                        {/* Spinner */}
                        <div className="relative">
                            <div className="w-16 md:w-20 h-16 md:h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 md:w-16 h-12 md:h-16 bg-white rounded-full"></div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col items-center text-center space-y-3">
                            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-500">
                                Payment Processing
                            </h1>
                            <p className="text-sm md:text-base text-gray-500 max-w-[250px] md:max-w-[300px]">
                                Please wait while we confirm your payment
                            </p>
                        </div>

                        {/* Additional Info - Optional */}
                        <div className="mt-4 text-center">
                            <p className="text-xs md:text-sm text-gray-400">
                                This may take a few moments
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
