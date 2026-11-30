import "../styles/navBar.css";
import { NavLink } from 'react-router-dom'
import LogoutButton from "./LogoutButton";
import { LayoutDashboard, Package, Factory, Tags, Users } from "lucide-react";
import supermarketLogo from "../assets/supermarket.svg";


function Navbar() {


    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <img src={supermarketLogo} alt="" width={30} height={30} />
                <span>Supermarket</span>
            </div>

            <nav className="sidebar-menu" aria-label="Admin navigation">
                <NavLink to='/dashboard'>
                    <span className="nav-label"><LayoutDashboard size={18} aria-hidden="true" />Dashboard</span>
                </NavLink>
                <NavLink to='/home'>
                    <span className="nav-label"><Package size={18} aria-hidden="true" />Products</span>
                </NavLink>

                <NavLink to='/manufacture'>
                    <span className="nav-label"><Factory size={18} aria-hidden="true" />Manufacturers</span>
                </NavLink>
                <NavLink to='/category'>
                    <span className="nav-label"><Tags size={18} aria-hidden="true" />Categories</span>
                </NavLink>
                <NavLink to='/user'>
                    <span className="nav-label"><Users size={18} aria-hidden="true" />Customers</span>
                </NavLink>


            </nav>

            <div className='logout-btn'>
                <LogoutButton />
                <span>Supermarket</span>
            </div>
        </div>
    );
}

export default Navbar;
