import { gsap } from 'gsap'
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function HeadingTextAbout() {
    const introRef = useRef<HTMLDivElement>(null);
    const textRef1 = useRef<HTMLSpanElement>(null);
    const textRef2 = useRef<HTMLSpanElement>(null);
    
useGSAP(() =>{
    const split1 = new SplitText(textRef1.current, { 
        type: 'chars' 
    });
    const split2 = new SplitText(textRef2.current, { 
        type: 'chars' 
    });

    split2.chars.forEach((char) => {
        char.classList.add('bg-linear-to-r', 'from-blue-500', 'to-blue-400', 'text-transparent', 'bg-clip-text');
    });

    const allChars = [...split1.chars, ...split2.chars];

    // Animasi muncul
    gsap.fromTo(allChars, 
        {
            y: 100,
            opacity: 0,
        }, 
        {
            y: 0,
            opacity: 1,
            ease: 'power4.out',
            stagger: 0.03,
            duration: 1,
            scrollTrigger: {
                trigger: introRef.current,
                start: 'top 80%',
            }
        }
    );

    // Parallax 3D
    gsap.to(allChars, {
        y: -50,
        rotationX: 15, // Efek 3D
        z: 100, // Depth
        ease: 'none',
        stagger: 0.02,
        scrollTrigger: {
            trigger: introRef.current,
            start: 'top bottom',
            end: 'bottom 20%',
            scrub: 2,
        }
    });

    return () => {
        split1.revert();
        split2.revert();
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }
},[])

    return(
        <div className="intro w-full min-h-screen flex items-center justify-center" ref={introRef}>
                <h1 className="flex gap-2 flex-col md:flex-row text-center text-4xl lg:text-5xl font-extrabold the-text">
                    <span ref={textRef1}>Apa yang kami</span> 
                    <span ref={textRef2}>Lakukan</span>
                </h1>
        </div>
    )
}