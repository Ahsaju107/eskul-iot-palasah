import AboutCards from "./AboutCards"

export default function AboutComponent(){
    return(
         <section className="mt-16 relative w-full h-full bg-slate-950">
            <div className="intro w-full min-h-screen flex items-center justify-center">
                <h1 className="text-center text-4xl lg:text-5xl font-extrabold">Apa yang kami <span className="bg-linear-to-r from-blue-500 to-blue-300 text-transparent bg-clip-text">Lakukan</span></h1>
            </div>
            <AboutCards/>
        </section>
    )
}