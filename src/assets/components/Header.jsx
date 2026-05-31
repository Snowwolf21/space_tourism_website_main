import {useState} from 'react'
import { Link, useLocation } from "react-router-dom"
import Logo from "/shared/logo.svg"
import Menu from "/shared/icon-hamburger.svg"
import Close from "/shared/icon-close.svg"


export default function Header() {
    const [isMenu, setMenu] = useState(false);
    const location = useLocation()

    return (
        <header className="absolute top-0 right-2.25 w-full px-4 py-4 
        md:flex md:justify-between md:items-center md:px-8 
        lg:justify-space">
            <div className="logo-box flex items-center justify-between md:justify-normal w-full p-2">
              <Link to="/">
                <img src={Logo} alt="logo" title="Logo" className="logo w-10 h-10 md:w-12 md:h-12" />
              </Link>
                 <div className="line   hidden lg:block h-0.25 ml-4 w-7/8 bg-white"></div>
              <img src={isMenu ? Close : Menu} alt="Menu" title='Menu'
               onClick={() => setMenu(!isMenu)}
               className="menu-icon md:hidden cursor-pointer" />
            </div>

          {/* Desktop Navigation */}
          <nav className="hidden text-gray-200 rounded-sm
           bg-stone-300/35 md:block ">
            <ul className="nav-links flex items-center justify-center gap-8 md:gap-0 lg:gap-0 mx-8">

              <li className={`${location.pathname === '/' ? "border-b-2 border-lime-50" : ""}`}
             >
                <Link to="/" className="flex items-center text-lg p-6 md:p-4">
                  <span className="font-bold text-xl tracking-wider md:hidden lg:inline mr-1">00</span>
                  <span className='tracking-widest font-medium'>Home</span>
                </Link>
              </li>


              <li className={` ${location.pathname === '/destination' ? "border-b-2 border-lime-50" : ""}`}
              >
                <Link to="/destination" className="flex items-center text-lg p-6 md:p-4">
                <span className="font-bold text-xl tracking-wider
                      md:hidden lg:inline mr-1">01</span>
                <span className='tracking-widest font-medium'>Destination</span></Link>
              </li>

              <li className={`${location.pathname === '/crew' ? "border-b-2 border-lime-50" : ""}`}
              >
                <Link to="/crew" className="flex items-center text-lg p-6 md:p-4">
                <span className="font-bold text-xl tracking-wider
                    md:hidden lg:inline mr-1">02</span>
                <span className='tracking-widest font-medium'>Crew</span></Link>
              </li>

              <li className={`${location.pathname === '/technology' ? "border-b-2 border-lime-50" : ""}`}
               >
                <Link to="/technology" className="flex items-center text-lg p-6 md:p-4">
                <span className="font-bold text-xl tracking-wider
                    md:hidden lg:inline mr-1">03</span>
                <span className='tracking-widest font-medium'>Technology</span></Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Navigation */}
           {isMenu && (
             <nav className={` ${isMenu ? "block" : "hidden"} bg-neutral-900 w-1/2 h-80 flex 
            justify-center absolute right-5 rounded-md`} >

                <ul className="nav-links  h-full  text-gray-200 text-xl font-medium  
                uppercase tracking-widest">
                    <li className="mt-8   hover:text-amber-50">
                        <Link to="/">
                        Home</Link>
                    </li>
                    <li className="mt-8   hover:text-amber-50">
                        <Link to="/destination">
                        Destination</Link>
                    </li>
                    <li className="mt-8   hover:text-amber-50">
                        <Link to="/crew">
                        Crew</Link>
                    </li>
                    <li className="mt-8   hover:text-amber-50">
                        <Link to="/technology">
                        Technology</Link>
                    </li>
                </ul>
            </nav>
           )}
        </header>
    )
}