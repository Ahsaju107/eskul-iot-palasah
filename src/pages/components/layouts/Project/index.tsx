export default function ProjectComponent(){
    return(
        <section className="mt-16 relative p-5 w-full h-full bg-linear-to-t from-10% from-slate-900 to-slate-950">
            <div className="title">
                <h1 className="text-center text-4xl lg:text-5xl font-extrabold">Apa yang kami <span className="bg-linear-to-r from-blue-500 to-blue-300 text-transparent bg-clip-text">Lakukan</span></h1>
            </div>
            <div className="wrapper">
                <div className="intro">
                    <div className="line"></div>
                </div>

                <div className="Belajar">
                    <div className="block"></div>
                    <img src="/img/hero.jpeg" /><span className="huge-text">Belajar</span>
                    <div className="caption">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat nihil qui vitae, maiores itaque 
                        illum vel perspiciatis quibusdam totam officia, fugiat nulla eaque consequuntur, quos beatae. Vero 
                        blanditiis enim sed.
                    </div>
                    <div className="nickname">Belajar</div>
                </div>
            </div>
        </section>
    )
}