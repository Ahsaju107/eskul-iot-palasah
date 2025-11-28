import Link from "next/link";

const UnderlineButtonLink = (props: any) => {
    const dataLinks = props.data;
    return(
        <li className="relative flex hover:text-blue-500 group">
            <Link href={props.link} className="mb-0.5">{props.title} 
            <span 
             className="absolute bottom-0 left-0 w-0 group-hover:w-full
             h-[3px] rounded-full bg-blue-500 transition-all duration-500">
            </span>
            </Link>
            
        </li>
    )
}

export default UnderlineButtonLink;