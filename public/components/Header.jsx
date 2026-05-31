import {useState} from 'react'
import { Link } from "react-router-dom"
import Logo from "../shared/logo.svg"
import Menu from "../shared/icon-hamburger.svg"
export default function Header() {
    const [isMenu, setMenu] = useState(false);

    return (
        <header className="absolute top-5 right-2.25 w-full px-2">
            <div className="logo-box flex items-center justify-between w-full px-8 py-4 ">
              <Link to="/">
                <img src={Logo} alt="logo" title="Logo" className="logo" />
              </Link>

              <img src={Menu} alt="Menu" onClick={() => setMenu(!isMenu)}
               className="menu-icon lg:hidden cursor-pointer" />
            </div>
            <nav className={` ${isMenu ? "block" : "hidden"} bg-neutral-900 w-1/2 h-80 flex 
            justify-center absolute right-5 rounded-md`} >

                <ul className="nav-links  h-full  text-gray-200 text-xl font-medium  
                uppercase tracking-widest">
                    <li className="mt-8  lg:my-0 hover:text-amber-50">
                        <Link to="/"> <span className="font-bold text-xl
                        mr-2">00</span>
                        Home</Link>
                    </li>
                    <li className="mt-8  lg:my-0 hover:text-amber-50">
                        <Link to="/destination">
                    <span className="font-bold text-xl
                     mr-2">01</span>
                        Destination</Link>
                    </li>
                    <li className="mt-8  lg:my-0 hover:text-amber-50">
                        <Link to="/crew">
                    <span className="font-bold text-xl mr-2">02</span>
                        Crew</Link>
                    </li>
                    <li className="mt-8  lg:my-0 hover:text-amber-50">
                        <Link to="/technology">
                    <span className="font-bold text-xl mr-2">03</span>
                        Technology</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}