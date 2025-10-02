import React from 'react'
import { IoMenu } from "react-icons/io5";

const Header = () => {
  return (
    <section className='header w-full text-[1.9vw] mobile:text-[1.7vw] sm:text-[1.5vw] md:text-[1.2vw] lg:text-[1vw] fixed top-0 left-0 z-50'>
        <div className='flex justify-between items-center w-full px-[5em] py-[2em]'>
            <div>
                <h3 className='text-[3.5em] text-white uppercase font-font_2'>VI</h3>
            </div>
            <div>
                <IoMenu className='text-[3.5em] text-white' />
            </div>
        </div>
    </section>
  )
}

export default Header