"use client";
import Image from "next/image"
import Container from "./Container"
import Link from "next/link"
import { NavbarData } from "@/constants"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react";
import SidebarMenu from "./SidebarMenu";
import { useState } from "react";


const Header = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();
  return (
    <header className="border-b border-b-darkBlue/10">
        <Container className="py-5">
            <nav>
                <div className="flex justify-between items-center">
                    <div className="logo">
                        <Link href="/">
                            <Image src="/logo.jpg" alt="Logo" width={200} height={80}/>
                        </Link>
                    </div>
                    <div className="nav-item hidden md:inline-flex gap-7 items-center uppercase tracking-wide font-medium">
                        {NavbarData?.map((item) => (
                            <Link key={item?.title} href={item?.href} className={`hover:text-lightOrange hoverEffect relative group overflow-x-hidden ${pathname === item?.href ? "text-lightOrange" : "text-darkBlue"}`}> {item?.title}
                            <span className={`w-full  h-px bg-lightOrange inline-block absolute left-0 bottom-0 group-hover:translate-x-0 hoverEffect ${pathname == item?.href ? "translate-x-0" : "-translate-x-[105%]"}`}></span>
                            </Link>
                        ))}
                    </div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="inline-flex md:hidden">
                        <Menu  className="text-darkBlue hover:text-lightOrange hoverEffect"/>
                    </button>
                </div>
            </nav>
        </Container>
        <div className="md:hidden">
            <SidebarMenu  isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} pathname={pathname}/>
        </div>
    </header>
  )
}

export default Header