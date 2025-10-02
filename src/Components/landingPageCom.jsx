import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { FaPlay } from "react-icons/fa";

export const GtaDate = () => {

    return (
        <div className='gta-date py-[1em] w-full'>
            <h2 className='text-[5em] leading-[0.9em] text-center font-font_2  uppercase text-white'>Coming</h2>
            <h2 className='text-[5em] leading-[0.9em] text-center font-font_2  uppercase text-white'>may 26</h2>
            <h2 className='text-[5em] leading-[0.9em] text-center font-font_2  uppercase text-white'>2026</h2>
        </div>
    )
}

export const Section01 = () => {

    useGSAP(()=>{
        const maskTimeLine = gsap.timeline({
            scrollTrigger:{
                trigger:".section-01",
                start:"0% 0%",
                end:"100% 0%",
                scrub:2,
                pin:true,
            },
        })
        maskTimeLine.to(".gta-img",{
            display:"none"
        })
        maskTimeLine.to(".masked-img",{
            maskSize:"35vh",
            maskPositionY:"30%",
            duration:2,
            backgroundColor:"#fff",
        },"S")
        maskTimeLine.to(".gta-video",{
            opacity:0
        },"S")
        maskTimeLine.to(".masked-img img",{
            delay:1,
            opacity:0
        },"S")

        maskTimeLine.from(".gta-date-container",{
            opacity:0,
            scale:1.2,
            duration:2,
        },"S2")

        maskTimeLine.to(".masked-img",{
            delay:1.5,
            opacity:0,
        },"S2")
        
        maskTimeLine.from(".gta-vi-logo",{
            opacity:0,
            duration:2,
            delay:1.2
        },"S2")

        maskTimeLine.to(".masked-img",{
            display:"none"
        })
        maskTimeLine.from(".gta-date-container .bgTrans",{
            height:"0%",
            duration:3
        })
        maskTimeLine.to(".section-01",{
            opacity:0,
        })  
            
    },[])

    const handleOnClick = () => {
        console.log("yess")
    }

    return (
    <div className='section-01 text-[3vw] mobile:text-[2vw] sm:text-[1.7vw] md:text-[1.2vw] lg:text-[1vw] overflow-hidden bg-black h-screen relative z-10 w-full'>
        <div className='masked-img relative z-20 w-full h-full bg-white'>
            <img className='w-[120vw] h-[120vh] object-cover' src="/Images/heroKeyArt (1).webp" alt="image" />
            <img className='gta-img h-[130vh] opacity-90 object-cover absolute top-[61%] left-[49.5%] -translate-x-[50%] -translate-y-[50%]' src="Images/heroKeyArt.webp" alt="image" />
        </div>
        <div className='gta-date-container absolute top-[23vh] left-0 w-full h-full flex-center justify-start flex-col z-10'>
            <img className='gta-vi-logo w-[35vh] object-cover' src="Images/vi.webp" alt="image" />
            <GtaDate />
            <div className='bgTrans absolute bottom-0 left-0 w-full h-full bg-black'></div>
        </div>
        <div className='gta-video absolute top-0 left-0 z-30 flex justify-center items-center w-full h-full'>
            <div onClick={handleOnClick} className='w-[6em] flex justify-center mt-[12em] items-center h-[6em] rounded-full bg-white'>
                <FaPlay className='text-[2em] text-[#59525E] ml-[0.2em]' /> 
            </div>
        </div>
    </div>
    )
}

export const Section02 = () => {

    useGSAP(()=>{

        const texttl = gsap.timeline({
            scrollTrigger:{
                trigger:".section-02",
                start:"0% 0%",
                end:"100% 0%",
                scrub:2,
                pin:true,
                // markers:true
            }
        })

        texttl.from(".section-02",{
            opacity:0,
        })

        texttl.to(".section-02 .bgTrans",{
            height:"0%",
            duration:1,
            opacity:0
        },"S")
        texttl.from(".section-02 .item",{
            opacity:0,
            duration:2,
            scale:1.3
        },"S")
        texttl.to(".section-02",{
            opacity:0,
        })

    },[])

    return(
        <section className='section-02 backdrop-blur-[2em] text-[1.7vw] mobile:text-[1.5vw] sm:text-[1.2vw] md:text-[1.1vw] lg:text-[1vw] w-full h-screen overflow-hidden flex-center flex-col z-10 bg-black absolute top-[100vh] text-white'>      
            <div className='item'>
                <div>
                    <div className='bgTrans w-full h-full absolute top-0 left-0 bg-black'></div>
                    <h2 className='text-[3em] font-font_2 text-center sm:text-start '>Vice City, USA.</h2>
                    <p className='text-[2.2em] leading-[1.1em] text-center sm:text-start font-font_2 w-full px-[3em] sm:p-0 sm:w-[30em]'>
                        Jason and Lucia have always known the deck is stacked against them. But when an easy score goes wrong, they find themselves on the darkest side of the sunniest place in America, in the middle of a criminal conspiracy stretching across the state of Leonida — forced to rely on each other more than ever if they want to make it out alive.
                    </p>
                </div>
            </div>
        </section>
    )
}

export const Section03 = () => {

    const videoRef = useRef(null)

    useGSAP(()=>{

        const videoTimeLine = gsap.timeline({
            scrollTrigger:{
                trigger:videoRef.current,
                scroller:"body",
                // markers:true,
                start:"0% 0%",
                end:"100% 0%",
                scrub:2,
                pin:true,
            }
        })
        videoRef.current.onloadedmetadata = () => {
            videoTimeLine.to(videoRef.current,{
                currentTime:videoRef.current.duration,
                duration:2,
            },"S")
            videoTimeLine.to(".section-03 .content",{
                y:"0%",
                duration:10,
                backgroundImage: "linear-gradient(to left bottom, #1a1725, #19121c, #150c14, #0d060a, #000000)",
                boxShadow: '0px 0px 60em 10em #000',
            },"S")
            videoTimeLine.to(".section-03",{
                y:"-50%",
                duration:4
            })
        }
    },[])

    return(
        <section className='section-03 relative text-[2.5vw] mobile:text-[2.2vw] sm:text-[1.9vw] md:text-[1.3vw] lg:text-[1vw] w-full h-full text-white bg-transparent'>
            <video ref={videoRef} muted playsInline preload='auto' className='video w-full relative h-screen object-cover object-[80%_0%] sm:object-0 ' src="videos/section03.mp4" />
            <div className='content py-[5em] flex flex-col gap-[1.5em] w-full h-fit absolute  overflow-hidden  top-[100vh] z-20 left-0'>
                <div className='px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0 overflow-hidden flex flex-col md:flex-row justify-start items-start gap-[1.5em] w-full'>
                    <div className='w-full md:w-1/2 pl-[5em] overflow-hidden'>
                        <h2 className='text-[4em] font-font_1 uppercase'>Jason duval</h2>
                        <h3 className='text-[2.5em] mt-[1em] leading-[1.2em] font-font_2 text-primary'>Jason wants an easy life, but things just keep getting harder.</h3>
                        <p className='text-[1.5em] my-[0.5em] font-font_2 leading-[1.2em]'>Jason grew up around grifters and crooks. After a stint in the Army trying to shake off his troubled teens, he found himself in the Keys doing what he knows best, working for local drug runners. It might be time to try something new.</p>
                    </div>
                    <div className='w-full md:w-1/2 h-[50vh] mobile:h-[80vh] lg:h-[100vh] rounded-[0.2em] md:mt-[15em] overflow-hidden bg-white'>
                        <img className='w-full h-full object-cover object-left-top' src="Images/Jason_Duval_02.webp" alt="image" />
                    </div>
                </div>
                <div className='w-full px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0 flex justify-start items-start gap-[1.5em]'>
                    <div className='w-full md:w-1/2 md:flex md:justify-end md:-mt-[15em]'>
                        <div className='w-[30em] md:w-[30em] h-[80vh] md:h-[110vh] rounded-[0.2em] overflow-hidden bg-white'>
                            <img className='w-full h-full object-cover object-[80%_0%] ' src="Images/Jason_Duval_01.webp" alt="image" />
                        </div>
                    </div>
                    <div className='w-full md:w-1/2'>
                        <div className='w-[30em] h-[80vh] md:h-[40vh] rounded-[0.2em] overflow-hidden bg-white'>
                            <img className='w-full h-full object-cover' src="Images/Jason_Duval_06.webp" alt="image" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Section04 = () => {

    const videoRef = useRef(null)

    useGSAP(()=>{
        const videoTimeLine = gsap.timeline({
            scrollTrigger:{
                trigger:videoRef.current,
                // markers:true,
                start:"0% 0%",
                end:"100% 0%",
                scrub:1.5,
                pin:true
            }
        })

        videoRef.current.onloadedmetadata = () => {
            videoTimeLine.from(".section-04",{
                opacity:0
            },"S")
            videoTimeLine.to(videoRef.current,{
                currentTime:videoRef.current.duration,
                duration:2,
            },"S")

            videoTimeLine.to(".section-04 .content",{
                y:"-50%",
                duration:2,
                backgroundImage:"linear-gradient(to left bottom, #1a1725, #19121c, #150c14, #0d060a, #000000)",
            })
        }

    },[])

    return(
        <section className='section-04 text-[2.5vw] mobile:text-[2.2vw] sm:text-[1.9vw] md:text-[1.3vw] lg:text-[1vw] relative text-white w-full h-full'>
            <video ref={videoRef} muted playsInline preload='auto' className='w-full h-screen relative object-cover object-[60%_0%] sm:object-0' src="videos/section04.mp4" />
            <div className='content w-full py-[5em] absolute top-[100vh] left-0 z-20'>
                <div className='pl-[2em] mobile:pl-[5em] sm:pl-[9em] w-full'> 
                    <h2 className='text-[3em] uppercase font-font_2 w-fit mobile:w-[13em] leading-[1.1em] '>"If anything happens, I'm right behind you."</h2>
                    <h2 className='text-[2em] my-[2em] font-font_2 w-fit mobile:w-[10em] leading-[1.1em] text-primary '>Another day in paradise, right?</h2>
                    {/* <p className='text-[1.7em] block md:hidden font-font_2 leading-[1.1em] w-[20em]'>Meeting Lucia could be the best or worst thing to ever happen to him. Jason knows how he'd like it to turn out but right now, it's hard to tell.</p> */}
                </div>
                <div className='flex gap-[1.5em] flex-col-reverse md:flex-row'>
                    <div className='w-full md:w-1/2 flex items-end gap-[1.5em] md:flex-col overflow-hidden px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0'>
                        <div className='w-full'>
                            <div className='w-[30em] md:w-full h-[85vh] lg:h-[100vh] bg-white rounded-[0.2em] md:mt-[10em] overflow-hidden'>
                                <img className='w-full h-full object-cover object-[10%_0%] ' src="Images/Jason_Duval_05.webp" alt="image" />
                            </div>
                        </div>
                        <div className='w-full flex justify-end'>
                            <div className='w-[30em] md:w-[35vw] h-[85vh] md:h-[40vh] lg:h-[50vh] bg-white rounded-[0.2em] overflow-hidden'>
                                <img className='w-full h-full object-cover object-[0%_0%] ' src="Images/Jason_Duval_03.webp" alt="image" />
                            </div>
                        </div>
                    </div>
                    <div className='w-full md:w-1/2 flex flex-col gap-[1.5em] px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0 overflow-hidden'>
                        <p className='text-[1.7em] font-font_2 leading-[1.1em] md:px-[2.5em]'>Meeting Lucia could be the best or worst thing to ever happen to him. Jason knows how he'd like it to turn out but right now, it's hard to tell.</p>
                        <div className='w-full'>
                            <div className='bg-white w-full md:w-[30em] h-[50vh] mobile:h-[80vh] lg:h-[110vh] md:mt-[10em]'>
                                <img className='w-full h-full object-cover object-[30%_0%] ' src="Images/Jason_Duval_04.webp" alt="image" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Section05 = () => {

    const videoRef = useRef(null)

    useGSAP(()=>{
        const videoTimeLine = gsap.timeline({
            scrollTrigger:{
                trigger:videoRef.current,
                scroller:"body",
                // markers:true,
                start:"0% 0%",
                end:"100% 0%",
                scrub:2,
                pin:true,
            }
        })
        videoRef.current.onloadedmetadata = () => {
            videoTimeLine.from(".section-05",{
                opacity:0
            },"S")
            
            videoTimeLine.to(videoRef.current,{
                currentTime:videoRef.current.duration,
                delay:0.2,
            },"S")

            videoTimeLine.to(".section-05 .content",{
                y:"-50%",
                backgroundImage:"linear-gradient(to left bottom, #1a1725, #19121c, #150c14, #0d060a, #000000)",
            })
        }
    },[])


    return(
        <section className='section-05 text-[2.2vw] mobile:text-[1.9vw] sm:text-[1.5vw] md:text-[1.2vw] lg:text-[1vw] text-white relative w-full h-full'>
            <video ref={videoRef} className='w-full h-screen object-cover object-[15%_0%] sm:object-0' src="videos/section05.mp4" muted playsInline preload='auto' />
            <div className='content overflow-hidden py-[3em] flex flex-col gap-[4em] w-full absolute top-[100vh] left-0 z-20'>
                <div className='flex md:flex-row flex-col-reverse justify-start items-start px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0 gap-[1.5em]'>
                    <div className='w-full md:w-1/2 rounded-[0.2em] overflow-hidden h-[50vh] mobile:h-[80vh] lg:h-[100vh] md:mt-[15em] md:pb-[1.5em]'>
                        <img className='w-full h-full object-cover object-[90%_0%]' src="Images/Lucia_Caminos_01.webp" alt="image" />
                    </div>
                    <div className='w-full md:w-1/2 px-[4em] lg:px-[10em] gap-[1em] flex flex-col justify-center'>
                        <h2 className='text-[5em] font-font_1 uppercase leading-[1.1em] text-start'>Lucia Caminos</h2>
                        <h3 className='text-[2.5em] font-font_2 pt-[1.5em] text-primary leading-[1.1em] w-[15em]'>Lucia’s father taught her to fight as soon as she could walk.</h3>
                        <p className='text-[1.6em] font-font_2 leading-[1.1em] w-[15em]'>Life has been coming at her swinging ever since. Fighting for her family landed her in the Leonida Penitentiary. Sheer luck got her out. Lucia’s learned her lesson — only smart moves from here.</p>
                    </div>
                </div>
                <div className='flex justify-start items-start px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0 gap-[1.5em]'>
                    <div className='w-full md:w-1/2 md:flex justify-end'>
                        <div className='w-[35em] md:w-[30em] rounded-[0.2em] overflow-hidden h-[85vh] lg:h-[100vh]'>
                            <img className='w-full h-full object-cover object-[60%_0%]' src="Images/Lucia_Caminos_05.webp" alt="image" />
                        </div>
                    </div>
                    <div className='w-full md:w-1/2 md:mt-[-15em] md:pt-[1.5em]'>
                        <div className='w-[35em] rounded-[0.2em] overflow-hidden h-[85vh] md:h-[55vh]'>
                            <img className='w-full object-cover h-full' src="Images/Lucia_Caminos_02.webp" alt="image" />
                        </div>
                    </div>
                </div>
                <div className='flex justify-center md:justify-end items-center'>
                    <p className='text-[1.6em] leading-[1.2em] md:mt-[-19em] w-[35em] md:w-[27em] font-font_2 px-[6em]'>
                        More than anything, Lucia wants the good life her mom has dreamed of since their days in Liberty City — but instead of half-baked fantasies, Lucia is prepared to take matters into her own hands.
                    </p>
                </div>
            </div>
        </section>
    )
}

export const Section06 = () => {

    const videoRef = useRef(null)

    useGSAP(()=>{
        const videoTimeLine = gsap.timeline({
            scrollTrigger:{
                trigger:".section-06",
                // markers:true,
                start:"0% 0%",
                end:"100% 0%",
                pin:true,
                scrub:1.5
            }
        })

        videoRef.current.onloadedmetadata = () =>{
            videoTimeLine.from(".section-06",{
                opacity:0
            },"S")
            videoTimeLine.to(videoRef.current,{
                currentTime:videoRef.current.duration
            },"S")
            videoTimeLine.to(".section-06 .content",{
                top:"0%",
                backgroundImage:"linear-gradient(to left bottom, #1a1725, #19121c, #150c14, #0d060a, #000000)",
            })
        }

    },[])
    

    return(
        <section className='section-06 w-full relative text-[2.2vw] mobile:text-[1.9vw] sm:text-[1.6vw] md:text-[1.3vw] lg:text-[1vw] text-white'>
            <div className='w-full h-screen'>
                <video ref={videoRef} className='w-full h-full object-cover' src="videos/section06.mp4" />
            </div>
            <div className='content w-full h-full absolute top-[100vh] py-[5em] left-0'>
                <div className='flex flex-col-reverse gap-[3em] pb-[4em] md:py-0 md:gap-0 md:flex-row px-[2em] mobile:px-[5em] sm:px-[10em] md:px-0'>
                    <div className='w-1/2 md:p-[8em] md:mt-[5em]'>
                        <h3 className='text-[1.5em] font-font_2 leading-[1.1em] '>Fresh out of prison and ready to change the odds in her favor, Lucia’s committed to her plan — no matter what it takes.</h3>
                    </div>
                    <div className='w-1/2 md:p-[8em]'>
                        <h3 className='text-[3em] font-font_2 text-primary leading-[1.1em] '>A life with Jason could be her way out.</h3>
                    </div>
                </div>
                <div className='flex flex-col md:flex-row gap-[1.5em] px-[2em] mobile:px-[5em] overflow-hidden sm:px-[10em] md:px-0'>
                    <div className='w-full md:w-1/2 flex justify-center md:justify-end md:mt-[5em]'>
                        <div className='w-full md:w-[40em] h-[50vh] mobile:h-[80vh] lg:h-[110vh]'>
                            <img className='w-full h-full object-cover object-[55%_0%]' src="Images/Lucia_Caminos_06.webp" alt="image" />
                        </div>
                    </div>
                    <div className='w-full md:w-1/2 flex flex-row md:flex-col gap-[1.5em] '>
                        <div className='w-full'>
                            <div className='w-[40em] md:w-full h-[85vh] lg:h-[100vh] '>
                                <img className='w-full h-full object-cover object-[0%_0%]' src="Images/Lucia_Caminos_04.webp" alt="image" />
                            </div>
                        </div>
                        <div className='w-full h-full'>
                            <div className='w-[40em] md:w-[35em] h-[85vh] lg:h-[56vh] '>
                                <img className='w-full h-full object-cover object-[30%_0%]' src="Images/Lucia_Caminos_03.webp" alt="image" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}