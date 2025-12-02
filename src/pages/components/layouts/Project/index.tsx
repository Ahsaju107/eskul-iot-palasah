import gsap from "gsap/all";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import CircleFillButtonComponent from "../Button/CircleFillButton";

gsap.registerPlugin(ScrollTrigger);


interface Project {
    image: string[];
    caption: string;
    nickname: string;
    background: string;
    buttonColor: string;
    textColor: string;
    buttonBorder: string;
}

const dataProjects: Project[] = [
    {
        image: ['/img/project-etrashbin-1.jpeg', '/img/project-etrashbin-2.jpeg'],
        caption: "lorem ipsum dolor sit amet amet amet amet amet aem dodfs;lkjdsfl;f fdjkf;ljdsfjdfhdjhfe eufheahasdlfkjhsd aweoiu fsdkjfhdf",
        nickname: 'Smart Home',
        background: 'bg-blue-500',
        buttonColor: 'from-blue-500 to-blue-400',
        textColor: 'text-blue-500',
        buttonBorder: 'border-blue-500'
    },
    {
        image: ['/img/project-etrashbin-1.jpeg', '/img/project-etrashbin-2.jpeg'],
        caption: "lorem ipsum dolor sit amet amet amet amet amet aem dodfs;lkjdsfl;f fdjkf;ljdsfjdfhdjhfe eufheahasdlfkjhsd aweoiu fsdkjfhdf",
        nickname: 'E-TrashBin',
        background: 'bg-emerald-500',
        buttonColor: 'from-emerald-500 to-emerald-400',
        textColor: 'text-emerald-400',
        buttonBorder: 'border-emerald-500'
    },
];


const ProjectComponent = () => {
    
    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const panels = gsap.utils.toArray<HTMLElement>('.panel');

        const scrollTwin = gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                scrub: 1,
                pin: true,
                snap: 1 / (panels.length - 1),
                start: 'top top',
                end: '+=3000',
            }
        })

        // animasi garis
        gsap.to('.line', {
            xPercent: '-100%',
            scrollTrigger: {
                trigger: lineRef.current,
                scrub: 0.5,
                start: 'center center',
                end: '+=1000',
            }
        })

        // animasi judul
        gsap.to('.title', {
            fontSize: '2rem',
            top: '10%',
            scrollTrigger: {
                trigger: lineRef.current,
                scrub: 0.5,
                start: 'center center',
                end: '+=1000'
            }
        })

        document.querySelectorAll('.blocking').forEach((element) => {
            gsap.fromTo(element,
                {
                    xPercent: 0,
                },
                {
                xPercent: 100,
                ease: 'none',
                scrollTrigger: {
                        containerAnimation: scrollTwin, 
                        trigger: element, 
                        start: 'center right', 
                        end: 'right right', 
                        scrub: 0.5,
                }
            })
        })

        document.querySelectorAll('.caption').forEach((element) => {
            gsap.fromTo(element,
                {
                    yPercent: 400,
                },
                {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: {
                        containerAnimation: scrollTwin, 
                        trigger: element, 
                        start: 'center bottom', 
                        end: 'right right', 
                        scrub: 0.5,
                }
            })
        })
        document.querySelectorAll('.project-button').forEach((element) => {
            gsap.fromTo(element,
                {
                    yPercent: 400,
                },
                {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: {
                        containerAnimation: scrollTwin, 
                        trigger: element, 
                        start: 'left bottom', 
                        end: 'right right', 
                        scrub: 0.5,
                }
            })
        })
        
        document.querySelectorAll('.project-name').forEach((element) => {
            gsap.fromTo(element,
                {
                    yPercent: -400,
                },
                {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: {
                        containerAnimation: scrollTwin, 
                        trigger: element, 
                        start: 'top bottom', 
                        end: 'right right', 
                        scrub: 0.5,
                }
            })
        })
        document.querySelectorAll('.project-image').forEach((element) => {
            gsap.fromTo(element,
                {
                    yPercent: -400,
                },
                {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: {
                        containerAnimation: scrollTwin, 
                        trigger: element, 
                        start: 'top bottom', 
                        end: 'right right', 
                        scrub: 0.5,
                }
            })
        })

    return () => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }
        
    }, [])

    return(
        <div className="relative" id="project">

            <div ref={containerRef} className="relative overflow-hidden">
                <div className="flex w-fit min-h-screen">
                    <div className="title absolute font-bold text-7xl lg:text-9xl z-20 top-[20%] left-8 lg:top-[20%]">
                        <h1>Hasil <br /><span className="bg-linear-to-r from-blue-500 to-blue-300 text-transparent bg-clip-text">Proyek</span><br  className="hidden md:block"/> Kami</h1>
                    </div>
                    {/* line */}
                    <section className="panel w-screen h-screen shrink-0 flex items-center justify-center relative bg-slate-950">
                        <div className="line w-full h-4 bg-blue-500 absolute top-1/2 " ref={lineRef}></div>
                    </section>
                        {dataProjects.map(({image, caption, nickname, background, buttonBorder, buttonColor, textColor}, index) => (
                            <section key={index} ref={wrapperRef} className={`panel w-screen h-screen shrink-0 relative bg-slate-900`}>
                                
                                {/* Container*/}
                                <div className="mobile-content h-full flex flex-col lg:flex-row items-center justify-center px-6 py-8 lg:p-0 gap-4 lg:gap-0 relative">
                                    
                                    {/* Gambar Project */}
                                    <div className="project-image-desktop flex gap-3 lg:gap-4 h-[180px] lg:h-[400px] lg:absolute z-20">
                                        <img src={image[0]} alt="gambar project" className={`object-cover h-full w-auto border-2 lg:border ${buttonBorder} lg:hover:-translate-y-1 transition-transform ease-in-out duration-300`} />
                                        <img src={image[1]} alt="gambar project" className={`object-cover h-full w-auto border-2 lg:border ${buttonBorder} lg:border-slate-900 lg:hover:-translate-y-1 transition-transform ease-in-out duration-300`} />
                                    </div>
                                    
                                    {/* Line vertikal - desktop only */}
                                    <div className={`line hidden lg:block w-5 h-screen absolute z-10 left-0 ${background}`}></div>
                                    
                                    {/* Nama Project */}
                                    <div className={`project-name font-bold text-2xl lg:text-3xl text-center lg:text-end lg:absolute lg:right-16 lg:top-16 ${textColor} lg:text-white`}>
                                        Project <span className="lg:block">{nickname}</span>
                                    </div>
                                    
                                    {/* Block - desktop only */}
                                    <div className={`blocking hidden lg:block absolute w-1/2 h-full top-0 left-0 -z-10 ${background}`}></div>
                                    
                                    {/* Caption */}
                                    <div className="caption text-sm text-justify text-gray-300 max-w-md lg:w-64 lg:absolute lg:right-0 lg:bottom-0 lg:mr-8 lg:mb-8">
                                        {caption}
                                    </div>
                                    
                                    {/* Button */}
                                    <div className="project-button w-64 mt-2 lg:mt-0 lg:absolute lg:left-16 lg:bottom-16">
                                        <CircleFillButtonComponent 
                                            buttonName={"Pelajari Lebih Lanjut"} 
                                            buttonBorder={buttonBorder} 
                                            buttonColor={buttonColor} 
                                            textColor={textColor}
                                        />
                                    </div>
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
        </div>
    )
}

export default ProjectComponent;