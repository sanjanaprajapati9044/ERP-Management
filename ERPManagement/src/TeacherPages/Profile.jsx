import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import { IoCamera } from "react-icons/io5";
import './CSS/Profile.css'
import axios from 'axios'
const Profile = () => {
  const [teacher, setTeacher] = useState(null)
  const fetchteacher = async () => {
    try {
        const res = await axios.get('/Data/Teachers.json');
        const number = localStorage.getItem('number')
        const  a = res.data?.find((t)=>t.mobile == number);
        setTeacher(a);
    } catch (error) {
        console.log(error)
    } 
  }

  useEffect(()=>{
    fetchteacher();    
  },[])

  return (
    <DashboardLayout>
        <div className="profile-header">
            <div className="profile-photo">
                <label htmlFor='profileImage'><IoCamera /></label>
                <input type="file" id='profileImage' accept='image/*' hidden/>       
            </div>
            <div className="profile-contact">
            <div className="profile-contact-inner">
                <p className="">Name</p>
                <p className="">{teacher?.name}</p>
            </div>
            <div className="profile-contact-inner">
                <p className="">Email</p>
                <p className="">{teacher?.email}</p>
            </div>
            <div className="profile-contact-inner">
                <p className="">Mobile No.</p>
                <p className="">{teacher?.mobile}</p>
            </div>
       </div>
        </div>
    </DashboardLayout>
  )
}

export default Profile