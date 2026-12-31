import { Outlet } from "react-router-dom"
import type { NavItemInterface } from "../interfaces"
import NavBar from "../components/NavBar"
import { useState } from "react"
import Footer from "../components/Footer"
  const naveItems: Array<NavItemInterface>=[
        {
            content: "Blog",
            route: "/"
        },
         {
            content: "Projects",
            route: "/projects"
        },
        {
            content: "About",
            route: "/about"
        },
        {
            content: "Newsletter",
            route: "/newsletter"
        },
    ]
const Root = () => {
    const [isDark, setIsDark] = useState<boolean>(false);
      const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };
  return (
         <div className={isDark ? "dark" : ""}>
             <div className="font-inter min-h-screen bg-white text-[#1A1A1A] transition-colors duration-300 dark:bg-bg-dark dark:text-white">
    <NavBar
    items={naveItems}
    btn="Your Name"
    toggleTheme={toggleTheme}/>

         <Outlet />
   
 


        <Footer />
      
      
    </div>
         </div>
  )
}

export default Root
