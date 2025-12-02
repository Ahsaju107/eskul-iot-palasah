import AboutCards from "./AboutCards"
import HeadingTextAbout from "./HeadingTextAbout";

export default function AboutComponent(){
 
    return(
         <section className="mt-16 relative w-full h-full bg-slate-950">
            <HeadingTextAbout/>
            <AboutCards/>
        </section>
    )
}