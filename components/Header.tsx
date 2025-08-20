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
        <Container className="py-2">
            <nav>
                <div className="flex justify-between items-center">
                    <div className="logo">
                        <Link href="/">
                            <Image src="/logo.jpg" alt="Logo" width={200} height={80}/>
                        </Link>
                    </div>
                    <div className="nav-item hidden md:inline-flex gap-7 items-center uppercase tracking-wide font-medium">
                        {NavbarData?.map((item) => (
                            <div key={item?.title} className="relative group">
                            <Link
                                href={item?.href}
                                className={`hover:text-lightOrange hoverEffect ${
                                pathname === item?.href ? "text-lightOrange" : "text-darkBlue"
                                }`}
                            >
                                {item?.title}
                                
                            </Link>

                            {/* Dropdown Menu */}
                            {item?.children && (
                                <div className="absolute left-0 top-full mt-6 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible hoverEffect">
                                {item.children.map((child) => (
                                    <Link
                                    key={child.title}
                                    href={child.href}
                                    className="block px-4 py-2 text-darkBlue hover:bg-lightOrange/10 hover:text-lightOrange"
                                    >
                                    {child.title}
                                    
                                    </Link>
                                ))}
                                </div>
                            )}
                            </div>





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