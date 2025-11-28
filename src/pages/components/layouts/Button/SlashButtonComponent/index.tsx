const SlashButtonComponent = (props: any) => {
    return(
        <>
            <button className="relative overflow-hidden flex items-center justify-center cursor-pointer bg-linear-to-r from-blue-500 to-blue-400 w-auto p-2 rounded-md   text-white/80 focus:text-white hover:text-white border border-blue-500 group">
                <p className="z-10  text-base transition-colors duration-500 text-[14px]"> {props.buttonName} </p>
                <span className="absolute w-full h-8 rotate-45 -translate-x-full group-hover:translate-x-full group-focus:translate-x-full bg-blue-400  transition-all duration-1000"></span>
            </button>
        </>
    )
}

export default SlashButtonComponent;