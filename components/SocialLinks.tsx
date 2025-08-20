import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"
import Link from "next/link"
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "./ui/tooltip"

const socialData=[
    {
        title: "Facebook",
        icon: <Facebook className="w-5 h-5" />,
        url: "https://www.facebook.com"
    },
    {
        title: "Twitter",
        icon: <Twitter className="w-5 h-5" />,
        url: "https://www.twitter.com"
    },
    {
        title: "Instagram",
        icon: <Instagram className="w-5 h-5" />,
        url: "https://www.instagram.com"
    },
    {
        title: "Youtube",
        icon: <Youtube className="w-5 h-5" />,
        url: "https://www.youtube.com"
    }
]
const SocialLinks = () => {
  return (
    <TooltipProvider>
        <div className="flex items-center gap-3">
            {socialData?.map((item)=> (
                <Tooltip key={item.title}>
                    <TooltipTrigger asChild >
                        <Link href={item.url} target="_blank" className="text-lightOrange border border-lightOrange/60 p-2.5 rounded-full hover:bg-darkBlue/30 hover:text-lightOrange hoverEffect">
                        {item?.icon}
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent className="text-xs uppercase font-medium bg-darkBlue text-lightOrange p-2 rounded-lg">
                        {item?.title}
                    </TooltipContent>
                </Tooltip>
            ))}
        </div>
    </TooltipProvider>

    
  )
}

export default SocialLinks