import { NavbarData } from "@/constants";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, useState } from "react";
import SocialLinks from "./SocialLinks";
import { useOutsideClick } from "@/constants/use-outside-click";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  pathname?: string;
}

const SidebarMenu: FC<SidebarProps> = ({ isOpen, onClose, pathname }) => {
  const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  // Track expanded dropdown
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (title: string) => {
    setOpenMenu(openMenu === title ? null : title);
  };

  return (
    <div
      ref={sidebarRef}
      className={`fixed inset-y-0 right-0 z-50 min-w-72 bg-bodyColor border-l border-l-darkBlue/20 transform ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } hoverEffect`}
    >
      {/* Close Button */}
      <div className="flex justify-end p-4">
        <button
          className="hover:text-red-700 hoverEffect"
          aria-label="Close Sidebar"
          onClick={onClose}
        >
          <X />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col px-5 gap-5 uppercase tracking-wide font-medium mt-3">
        {/* Logo */}
        <div className="logo mb-5">
          <Link href="/">
            <Image src="/logo.jpg" alt="Logo" width={250} height={80} />
          </Link>
        </div>

        {NavbarData?.map((item) => (
          <div key={item?.title} className="flex flex-col">
            {/* Parent Item */}
            {item?.children ? (
              <button
                onClick={() => toggleMenu(item.title)}
                className={`flex justify-between items-center w-full text-left hover:text-lightOrange hoverEffect ${
                  item?.href === pathname && "text-lightOrange"
                }`}
              >
                {item.title}
                {openMenu === item.title ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
            ) : (
              <Link
                onClick={onClose}
                href={item?.href}
                className={`hover:text-lightOrange hoverEffect ${
                  item?.href === pathname && "text-lightOrange"
                }`}
              >
                {item?.title}
              </Link>
            )}

            {/* Dropdown Children */}
            {item?.children && openMenu === item.title && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                {item.children.map((child) => (
                  <Link
                    key={child.title}
                    href={child.href}
                    onClick={onClose}
                    className="text-sm text-darkBlue hover:text-lightOrange hoverEffect"
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Social Links */}
      <div className="mt-5 ms-5">
        <SocialLinks />
      </div>
    </div>
  );
};

export default SidebarMenu;
