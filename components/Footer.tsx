import React from 'react'
import Container from './Container'
import Link from 'next/link'
import Image from 'next/image'
import SocialLinks from './SocialLinks'
import { HomeIcon, MailOpenIcon, PhoneCallIcon } from 'lucide-react'

const Footer = () => {
    const year = new Date().getFullYear();
  return (
    <footer>
        <div className='bg-darkBlue/5 py-8'>
            <Container>
                <div className="flex justify-between flex-wrap">
                    <div className="flex flex-col w-full md:w-2/6 mb-10 md:mb-0">
                        <h4 className="font-bold mb-3">About</h4>
                        <Link href="/"> <Image src="/logo.png" alt="Logo" width={250} height={80}/> </Link>
                        <div className="my-3">
                            <p className='text-black/80'>Welcome to our website, where innovation meets creativity. We deliver quality solutions, insightful resources, and inspiring ideas to empower success.</p>
                        </div>
                        <SocialLinks />
                    </div>
                    <div className="flex flex-col w-2/6 md:w-1/6 mb-10 md:mb-0">
                        <h4 className="font-bold">Quick Links</h4>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Home</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">About</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Product</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Contact</Link>
                        </div>
                    </div>
                    <div className="flex flex-col w-2/6 md:w-1/6 mb-10 md:mb-0">
                        <h4 className="font-bold">Our Services</h4>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services One</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services Two</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services Three</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services Four</Link>
                        </div>
                        <div className="mt-2 text-darkBlue hover:text-lightOrange">
                            <Link href="/">Services Five</Link>
                        </div>
                    </div>
                    <div className="flex flex-col w-full md:w-1/6 mb-5 md:mb-0 text-black/80">
                        <h4 className="font-bold text-black">Contact Us</h4>
                        <div className="mt-2">
                            <div className='flex items-center gap-2 '>
                                <HomeIcon className='w-10 h-10'/>
                                <p> Bashundhara, Dhaka, Bangladesh</p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <div className='flex items-center gap-2'>
                                <PhoneCallIcon className='w-7 h-7'/>
                                <p>+880 123 456 789</p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <div className='flex items-center gap-2'>
                                <MailOpenIcon className='w-7 h-7'/>
                                <p>info@yourdomain.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
        <div className="py-5 bg-darkBlue/8">
            <p className="text-center text-darkBlue">© {year} Walton Chemicals. All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer