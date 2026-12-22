import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import  './CSS/Dashboard.css'
import DashboardLayout from '../Components/DashboardLayout'
import { FaChalkboardTeacher } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { SiGoogleclassroom } from "react-icons/si";
import { LuSchool } from "react-icons/lu";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { BsFillPeopleFill } from "react-icons/bs";
import { PiStudentFill } from "react-icons/pi";
import { BiTask } from "react-icons/bi";
import { MdOutlinePendingActions } from "react-icons/md";
const Dashboard = () => {

  const navigate = useNavigate();
  const [role, setRole] = useState('')

  useEffect(()=>{
  let token = localStorage.getItem("token")
  setRole(localStorage.getItem('role'))
  console.log(token)
   if(!token){
   console.log(token)
    navigate('/login')
   }
  },[])

  return (
    <>
     <DashboardLayout>
        {
          role == "admin" ? (
            <>
            <div className="dashboard-card-outer">
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <PiStudentBold />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>100+</h3>
                  <h5>Students Registerd</h5>
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <FaChalkboardTeacher />
                  </div>
                </div>
                <div className="dashboard-card-text">
                  <h3>70+</h3>
                  <h5>Teachers working</h5> 
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <SiGoogleclassroom />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>40+</h3>
                  <h5>Classes Provides</h5>
                </div>
              </div>
            </div>
            </>
          ) : role == "superAdmin" ? 
          (<>
              <div className="dashboard-card-outer">
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <LuSchool />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>Total Schools</h3>
                  <h5>24+</h5>
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <MdOutlineAdminPanelSettings />
                  </div>
                </div>
                <div className="dashboard-card-text">
                  <h3>Total Admins</h3>
                  <h5>38+</h5> 
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <BsFillPeopleFill />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>Total Teachers</h3>
                  <h5>456+</h5>
                </div>
              </div>
            </div>
          </>) :
          (<>
          <div className="dashboard-cards-container">
            <div className="dashboard-card-outer">
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <PiStudentFill />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>Total Students</h3>
                  <h5>120+</h5>
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <BiTask />
                  </div>
                </div>
                <div className="dashboard-card-text">
                  <h3>Attendence</h3>
                  <h5>Mark</h5> 
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <SiGoogleclassroom />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>My Classes</h3>
                  <h5>04</h5>
                </div>
              </div>
              <div className="dashboard-cards">
                <div className="dashboard-card-icon-outer">
                  <div className="dashboard-card-icon">
                    <MdOutlinePendingActions />
                  </div>
                </div>
                <div className="dashboard-card-text"> 
                  <h3>Pending Work</h3>
                  <h5>08</h5>
                </div>
              </div>
            </div>
          </div>
          </>)
         
        }
     </DashboardLayout>
    </>
  )
}

export default Dashboard