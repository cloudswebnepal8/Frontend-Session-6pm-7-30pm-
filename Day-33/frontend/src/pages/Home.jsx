// import { href } from "react-router-dom"
// import Slider from "../components/Slider"
// import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa"

// function Home() {

//     const socialLinks = [
//         {
//             href: 'https://www.facebook.com/greenlandnepal',
//             icon: <FaFacebook />
//         },
//         {
//             href: 'https://www.instagram.com/greenlandnepal/',
//             icon: <FaInstagram />
//         },
//         {
//             href: 'https://www.linkedin.com/company/greenland-nepal/',
//             icon: <FaLinkedin />
//         },
//         {
//             href: "https://www.twitter.com/greenlandnepal",
//             icon: <FaTwitter />
//         }
//     ]
//     return (
//         <>
//             <div>
//                 <div className="flex md:flex-row flex-col">
//                     <div className="px-5 py-1 md:py-12 items-center justify-center md:w-1/2 flex flex-col w-full">
//                         <h2 className="pt-30 font-bold text-green-400 text-xl md:text-3xl">Welcome to Greenland Nepal</h2>
//                         <p className="md:text-xl text-justify pt-3 text-gray-500">Discover beautiful indoor and outdoor plants that bring life,freshness and calm to your space.</p>

//                         <div className="flex gap-6 py-8 mr-40 text-white">
//                             {
//                                 socialLinks.map((link, index) => (
//                                     <a key={index}
//                                         href={link.href}
//                                         target="_blank"
//                                         className="p-3 rounded-full bg-green-400 hover:scale-105 transition duration-500 ease-in-out"
//                                     >
//                                         {link.icon}
//                                     </a>

//                                 ))
//                             }
//                         </div>
//                     </div>

//                     <div className="md:w-1/2 p-4 w-full">
//                         <Slider />

//                     </div>
//                 </div>
//             </div>

//         </>

//     )
// }

// export default Home



import { FaFacebook, FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa";
import Slider from "../components/Slider";
import About from "./About";
import Contact from "./Contact";
import Services from "./Service";
import { motion } from "framer-motion";
export default function Home() {
    const socialLinks = [
        { href: "https://www.facebook.com/greenlandnepal", icon: <FaFacebook /> },
        { href: "https://www.instagram.com/greenlandnepal/", icon: <FaInstagram /> },
        { href: "https://www.tiktok.com/", icon: <FaTiktok /> },
        { href: "https://www.tiktok.com/", icon: <FaTwitter /> }, // Should be Twitter link
    ];
    return (
        <div className="w-full">
            <div className="flex flex-col md:flex-row min-h-screen">
                <div className="w-full md:w-1/2 items-center flex flex-col justify-center mt-10 px-5 py-12">


                    <h2 className="font-bold text-xl md:text-3xl text-green-500 pt-3 ">Welcome to GreenLand Nepal</h2>

                

                    <p className="text-sm md:text-xl text-justify mt-2 ml-2 text-green-500">
                        Discover beautiful indoor and outdoor plants that brings life, freshness and calm to your spaces and environment.Each plant is carefully nurtures to thrive in your home to enhacne natural beauty.
                    </p>


                    <div className="flex gap-6 py-8 mr-40">

                        {socialLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-full bg-gray-300 hover:scale-110 hover:bg-green-600 transition duration-300"
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                </div>
                <div className="w-full md:w-1/2 p-4">
                    <Slider />
                </div>
            </div>
            <Services />
            <About />
            <Contact />
        </div>
    )
}


