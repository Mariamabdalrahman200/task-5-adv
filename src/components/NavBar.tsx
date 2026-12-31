import { useState } from "react"
import type { NavBarProps } from "../interfaces"
import { Link, NavLink } from "react-router-dom"
import { HiBars3BottomRight, HiXMark } from "react-icons/hi2"
import ThemeToggle from "./ThemeToggle"

const NavBar = ({items,btn,toggleTheme}: NavBarProps)=> {
    const [showMenu , setShowMenu] = useState(false)
  return (
    <>
    <nav className="mx-auto flex w-full items-center justify-between px-20 py-20 md:px-32 md:py-30 lg:px-112">
    <Link to="/" className="text-[18px] font-semibold leading-24 md:text-[20px]">{btn}</Link>
       <div className="hidden items-center gap-22 md:flex" >
         <ul className="flex items-center gap-22">
            {items.map((item , index) => {
                return(
                    <li  key={index}><NavLink to={item.route} className={({ isActive }) =>
    `py-5 text-[18px] leading-24 lg:text-[20px] ${
      isActive ? "border-b border-current font-bold" : ""
    }`
  } >{item.content}</NavLink></li>
                )
            })}
        </ul>
        <ThemeToggle toggleTheme={toggleTheme}/>
       </div>
     
      <HiBars3BottomRight className="block size-32 cursor-pointer md:hidden" onClick={()=>setShowMenu(!showMenu)}/>
    </nav>
   <div
  className={`fixed inset-0 z-50 flex-col items-center justify-between bg-light-bg px-20 py-20 dark:bg-bg-dark md:hidden ${
    showMenu ? "flex" : "hidden"
  }`}
>
  <div />

  <div className="flex flex-col items-center gap-54">
    <Link
      to="/"
      onClick={() => setShowMenu(false)}
      className="text-[18px] font-semibold leading-24"
    >
      {btn}
    </Link>

    <div className="flex flex-col items-center gap-20">
      <ul className="flex flex-col items-center gap-20">
        {items.map((item, index) => {
          return (
            <li key={index} className="p-8">
              <NavLink
                to={item.route}
                onClick={() => setShowMenu(false)}
                className={({ isActive }) =>
                  `pb-4 text-[18px] leading-24 ${
                    isActive ? "border-b border-current font-bold" : ""
                  }`
                }
              >
                {item.content}
              </NavLink>
            </li>
          )
        })}
      </ul>

      <ThemeToggle toggleTheme={toggleTheme} />
    </div>
  </div>

  <HiXMark
    className="size-32 cursor-pointer"
    onClick={() => setShowMenu(false)}
  />
</div>
     
    </>
  )
}

export default NavBar
