import React from 'react'
import { Section01, Section02, Section03, Section04, Section05, Section06} from '../Components/landingPageCom'



const LandingPage = () => {


  return (
    <div className='relative'>
        <Section01 />
        <Section02 />
        <Section03 />
        <Section04 />
        <Section05 />
        <Section06 />
        <div className='w-full h-screen'></div>
    </div>
  )
}

export default LandingPage