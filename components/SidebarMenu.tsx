import { NavbarData } from "@/constants";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import SocialLinks from "./SocialLinks";
import { useOutsideClick } from "@/constants/use-outside-click";

interface SidebarProps{
    isOpen: boolean;
    onClose: () => void;
    pathname?: string;
}
const SidebarMenu: FC<SidebarProps> = ({ isOpen, onClose, pathname }) => {
    const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  return (
    <div ref={sidebarRef} className={`fixed inset-y-0 right-0 z-50 min-w-72 bg-bodyColor border-l border-l-darkBlue/20 transform ${isOpen ? "translate-x-0" : "translate-x-full"}  hoverEffect`}>
        <div className="flex justify-end p-4">
            <button className="hover:text-red-700 hoverEffect" aria-label="Close Sidebar" onClick={onClose}>
            <X />
        </button>
        </div>
        <nav className="flex flex-col px-5 gap-7 uppercase tracking-wide font-medium mt-3">
            <div className="logo">
            <Link href="/">
                <Image src="/logo.jpg" alt="Logo" width={250} height={80}/>
            </Link>
        </div>
        {NavbarData?.map((item)=>(
            <Link onClick={onClose} key={item?.title} href={item?.href} className={`hover:text-lightOrange hoverEffect ${item?.href === pathname && "text-lightOrange"}`}>
                {item?.title}
            </Link>
        ))}
        </nav>
        <div className="mt-5 ms-5">
            <SocialLinks />
        </div>
    </div>
  )
}

export default SidebarMenu