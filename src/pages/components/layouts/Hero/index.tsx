import FillButtonComponent from '../Button/FillButton';
import SlashButtonComponent from '../Button/SlashButtonComponent';
import { BsStars } from "react-icons/bs";
import { FaCode } from 'react-icons/fa6'
import { CgSmartphoneChip } from "react-icons/cg";
import HeroMetricsSection from './HeroMetricsSection';

const HeroComponent = () => {
    return(
    <>
    <section className='relative w-full h-screen'>
        <div
        className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[40px_40px]"
        ></div>
        <div className='absolute bottom-0 -translate-x-40 h-[400px] w-[400px] bg-blue-600 opacity-20 rounded-full blur-3xl'></div>
        <div className='mt-20 w-full h-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-0 p-5'>
            {/* left content */}
            <div className='flex flex-col justify-center md:mr-auto lg:pl-5 gap-4 '>
                <div className='flex gap-2 mb-5 items-center mx-auto w-80 md:w-full py-1 px-2 text-[14px] text-blue-400 ring-1 ring-slate-400/40 rounded-full'>
                    <BsStars/>
                    <p className='text-white'>Ekstrakurikuler SMK Negeri 1 Palasah</p>
                </div>
            <h1 className='text-4xl lg:text-6xl text-center sm:text-left font-extrabold mb-3'>Ekstrakurikuler<br/> 
                <span className='bg-linear-to-r text-3xl md:text-4xl lg:text-6xl from-blue-400 to-blue-300 text-transparent bg-clip-text'>Internet of Things</span>
            </h1>
            <p className='text-gray-300/70 lg:text-xl text-justify md:text-left mb-2'>
                Temukan potensi minat dan bakat Anda bersama ekskul yang mendukung,
                fasilitas memadai, dan sumber daya berkualitas tinggi.
            </p>
            <div className='flex justify-center md:justify-start gap-4 mb-6'>
                <SlashButtonComponent buttonName={'Daftar Sekarang'}/>
                <FillButtonComponent buttonName={'Lihat Proyek kami'}/>
            </div>
            <HeroMetricsSection/>
            </div>
            {/* right content */}
            <div className='relative text-blue-400 text-2xl flex justify-center items-center    '>
                <div className='absolute top-0 left-0 md:ml-3 rounded-lg ring-1 ring-blue-400/50 p-3 hover:-translate-y-1 transition-transform duration-500'><FaCode/></div>
                <div className='absolute bottom-0 right-0 rounded-lg ring-1 ring-blue-400/50 p-3 hover:-translate-y-1 transition-transform duration-500'><CgSmartphoneChip/></div>
                
            </div>
        </div>
    </section>
    </>
    )
}

export default HeroComponent;