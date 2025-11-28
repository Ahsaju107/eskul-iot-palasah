"use client";
import styles from '../aboutcard.module.scss'

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AboutCards = () => {
    const StickyCardData = [
        {
            index: '01',
            title: 'Kamen Rider',
            subtitle: 'nguwawor',
            image: '/img/hero.jpeg',
            description:
             "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet",
        },
        {
            index: '02',
            title: 'Ngoding',
            subtitle: 'nguwawor',
            image: '/img/hero.jpeg',
            description:
             "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet",
        },
        {
            index: '03',
            title: 'Bersosialisasi',
            subtitle: 'nguwawor',
            image: '/img/hero.jpeg',
            description:
             "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet",
        },
    ];

    const container = useRef(null);

    useGSAP(() => {
        const stickyCards = document.querySelectorAll('.sticky-card');

        stickyCards.forEach((card, index) => {
            gsap.set(card, {
                zIndex: index + 1
            });
            
            if(index < stickyCards.length - 1){
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: stickyCards[stickyCards.length - 1],
                    end: "top top",
                    pin: true,
                    pinSpacing: false,
                });
            }
            if(index < stickyCards.length - 1){
                ScrollTrigger.create({
                    trigger: stickyCards[index + 1],
                    start: "top bottom",
                    end: "top top",
                    scrub: 1,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const scale = 1 - progress * 0.25;
                        const rotation = (index % 2 === 0 ? 5 : -5) * progress;
                        const afterOpacity = progress;

                        gsap.to(card,{
                            scale: scale,
                            rotation: rotation,
                            "--after-opacity": afterOpacity,
                            duration: 0.3,
                            ease: "power2.out",
                            overwrite: "auto"
                        })
                    }
                })
            }
        })
    }, {scope: container})

    return(
        <div className="relative sticky-cards w-full h-full" ref={container}>
            {StickyCardData.map((CardData, index) => (
                <div 
                    className={`${styles.stickyCard} p-5 rounded-t-lg  sticky-card grid grid-cols-1 lg:grid-cols-2 justify-between w-full min-h-screen bg-linear-to-br from-75% from-slate-950 to-blue-500`} 
                    key={index}
                >
                    <div className="sticky-card-index text-6xl font-extrabold">
                        <h1>{CardData.index}</h1>
                    </div>
                    <div className="sticky-card-content overflow-hidden w-full lg:w-[400px]">
                        <div className="sticky-card-content-wrapper flex flex-col gap-5">
                            <div className="sticky-card-header font-bold text-4xl md:text-5xl">
                                {CardData.title}
                            </div>
                            <div className="sticky-card-image h-[250px] lg:h-full overflow-hidden">
                                <img src={CardData.image} alt="about-card-image" className="w-full h-full object-cover" />
                            </div> 
                            <div className="sticky-card-description flex flex-col md:flex-row text-justify text-[12px] gap-4">
                                <h4 className="font-semibold text-base lg:mr-8">{CardData.subtitle}</h4>
                                <p>{CardData.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AboutCards;