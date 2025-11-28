import UnderlineButtonLink from "../Button/UnderlineButtonLink";
import FillButtonComponent from "../Button/FillButton";
import { FaBars } from 'react-icons/fa6'
import { FaXmark } from "react-icons/fa6";
import { useState } from "react";
import Image from "next/image";

const LOGO_PATH = '/img/logo.png';
const LOGO_WIDTH = 40;
const LOGO_HEIGHT = 40;

const dataLink = [
    {title: 'Beranda', link: '/'},
    {title: 'Tentang', link: '/'},
    {title: 'Proyek', link: '/'},
]

const Navbar = () => {
    const [isOpen,setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(prev => !prev);
    const closeMenu = () => setIsOpen(false);

    return(
    <>
        <header className="w-full fixed z-50 top-0 py-3 px-6 backdrop-blur-xs">
            {/* desktop navbar */}
            <nav className="md:flex justify-between hidden">
                <Image alt="logo" src={LOGO_PATH} width={LOGO_WIDTH} height={LOGO_HEIGHT} />
                <ul className="flex gap-6 items-center">
                    {dataLink.map((data: any) => (
                        <UnderlineButtonLink title={data.title} link={data.link}/>
                    ))}
                </ul>
                <FillButtonComponent buttonName={"Daftar"}/>
            </nav>

            {/* mobile navbar */}
            <nav className="md:hidden flex w-full justify-between">
                <Image alt="logo" src={LOGO_PATH} width={LOGO_WIDTH} height={LOGO_HEIGHT} />
                <button onClick={toggleMenu} className="text-lg"><FaBars/></button>
            <div className={`${isOpen ? 'translate-y-0' : '-translate-y-full'} absolute p-5 top-0 left-0 w-full gap-5 text-3xl flex flex-col justify-center items-center h-screen bg-linear-180 from-slate-950 to-slate-900 duration-800  rounded-b-lg transition-transform ease-in-out`}>
                <button onClick={closeMenu} className="text-3xl absolute top-0 right-0 m-4"><FaXmark/></button>
                    {dataLink.map((data: any) => (
                        <UnderlineButtonLink title={data.title} link={data.link}/>
                    ))}
                <FillButtonComponent buttonName={"Gabung Eskul"}/>
            </div>
            </nav>
        </header>
    </>
    )
}

export default Navbar;