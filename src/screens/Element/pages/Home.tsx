import React from 'react'
import Header from '../../parent/Header'
import { FrameWrapperByAnima } from '../sections/FrameWrapperByAnima/FrameWrapperByAnima'
import { FrameByAnima } from '../sections/FrameByAnima/FrameByAnima'

function Home() {
  return (
    <div className="relative w-full min-h-screen bg-[#f6f7ff] flex flex-col">
     {/* <Header/> */}
      {/* <DivWrapperByAnima /> */}
      <FrameWrapperByAnima />
      <FrameByAnima />
      
      
      {/* <div className="fixed top-[554px] left-[952px]">
        <PartyPopperIcon className="w-4 h-4" />
      </div> */}
    </div>
  )
}

export default Home