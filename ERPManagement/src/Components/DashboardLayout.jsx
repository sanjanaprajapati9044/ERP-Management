import React, { useState, useEffect } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { CgProfile } from "react-icons/cg";
import {NavLink, useNavigate} from 'react-router-dom'
import { MdDashboard } from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import { GiTeacher } from "react-icons/gi";
import { PiStudentBold } from "react-icons/pi";
import { SiGoogleclassroom, SiPanasonic } from "react-icons/si";
import { GiBookCover } from "react-icons/gi";
import { IoSettings } from "react-icons/io5";
import { RiAdminFill } from "react-icons/ri";
import { MdAppRegistration } from "react-icons/md";
import Swal from 'sweetalert2'
import './CSS/DashboardLayout.css'

const DashboardLayout = ({children}) => {
  const [isClose, setIsClose] = useState(false)
  const [role, setRole] = useState('');

  const navigate = useNavigate()

   const  handleSidebar =()=>{
    setIsClose(!isClose);
  }

  useEffect(()=>{
    setRole(localStorage.getItem('role') ?? "Guest")
  },[])

 const tabs = {
    superAdmin:[
        {title:"Dashboard" , path:"/dashboard",icon:MdDashboard },
        { title:"Admins", path:'/admins',icon:RiAdminFill}
    ],
    admin:[
        {title:"Dashboard" , path:"/dashboard",icon:MdDashboard },
        {title:"Registration" , path:"/registration",icon:MdAppRegistration},
        {title:"Fees" , path:"/fees",icon:FaRupeeSign},
        {title:"Teachers" , path:"/teachers",icon:GiTeacher},
        {title:"Students" , path:"/students",icon:PiStudentBold},
        {title:"Class" , path:"/class",icon:SiGoogleclassroom},
        {title:"Subjects" , path:"/subjects",icon:GiBookCover},
        {title:"Setting" , path:"/settings",icon:IoSettings},
    ],
    teacher:[
        {title:"My Dashboard" , path:"/dashboard",icon:MdDashboard},
        {title:"Fees" , path:"/fees",icon:FaRupeeSign},
        {title:"Students" , path:"/students",icon:PiStudentBold},
        {title:"My Class" , path:"/myClass",icon:SiGoogleclassroom},
        {title:"profile" , path:"/profile",icon:CgProfile},
    ]
 }
  const roleTabs = tabs[role] || [];
  

  const handleLogout = () => {

    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, Logout"
    }).then((result) => {
        if (result.isConfirmed){

            Swal.fire({
                title: "Logout",
                text: " Logout successfully",
                icon: "success"
            });
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            navigate('/login')  
        } else{
            Swal.fire({
                title: "Logout",
                text: " Logout cancelled",
                icon: "error"
            });
        }   
    });

    //localStorage.clear();
    // removing the specific item 
  }
  return (
    <>
    <div className="dashboardLayout-outer">
        <div className={`dashboardLayout-sidebar ${isClose ? 'sidebar-close' : ''}  `}>
            <div className="logo">
            <img src="./Images/ErpLogo.png" alt="Logo" />
            <p>ERP Management</p>
            </div>
            <div className="sidebar-menu">
               
                    {   
                        roleTabs.map((tab) => {
                            const Icon = tab.icon; 
                            return ( 
                                <NavLink key={tab.path}  to={tab.path} className={({isActive})=>`navlinks ${isActive ? 'sidebar-active' : '' } `} >
                                 <Icon/>
                                 {
                                    !isClose && ( <span> {tab.title} </span> )
                                 }
                                </NavLink>     
                            )
                            
                        })
                    }
                
            </div>
            <div className="sidebar-bottom">
               <button onClick={()=>handleLogout()}>Logout</button>
            </div>
             
        </div>
        <div className="dashboardLayout-main">
            <div className="dashboardLayout-header">
               
                <div className="dashboardLayout-headerleft">
                    <button onClick={handleSidebar}>X</button>
                    <h5>Welcome back {role}</h5>
                </div>
                <div className="dashboardLayout-headerright">
                    <div className="profile"><CgProfile className="profile-icon" /></div>
                    <div className="hamburger"><RxHamburgerMenu /></div>
                </div>
            </div>
            <div className="dashboardLayout-content">
                {children}
            </div>
        </div>
    </div>
    </>
  )
}

export default DashboardLayout