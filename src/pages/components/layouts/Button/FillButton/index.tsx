type TypeProps = {
    buttonName: string
}

const FillButtonComponent = ({buttonName}: TypeProps) => {
    return(
        <>
            <button className="relative overflow-hidden flex items-center justify-center cursor-pointer w-auto py-2 px-4 rounded-md text-white/80  text-[14px] focus:text-white hover:text-white border border-blue-500 group">
                <p className="z-10  text-base transition-colors duration-500 text-[14px]"> {buttonName} </p>
                <span className="absolute w-full h-full -translate-x-full group-hover:translate-x-0 group-focus:translate-x-0 bg-linear-to-r from-blue-500 to-blue-400 transition-transform ease-in-out duration-500"></span>
            </button>
        </>
    )
}

export default FillButtonComponent;

