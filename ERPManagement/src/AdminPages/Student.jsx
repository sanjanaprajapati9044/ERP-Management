import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import './CSS/Student.css'
import { Table } from 'react-bootstrap'
import { IoEye } from "react-icons/io5";
import axios from 'axios'
const Student = () => {
    const [studentData, setstudentData] = useState([])

    const fetchStudentData = async ()=>{
        const res = await axios.get('/Data/Student.json');
        setstudentData(res.data);
    }
    useEffect(()=>{
       fetchStudentData();
    },[])
  return (
    <>
    <DashboardLayout >
        <div className="student-header">
            <h4>All Students</h4>
            <input type="search" placeholder='serach by name, email, phone' />
        </div>
        <div className="student-container">
            <Table  striped bordered>
                <thead>
                    <tr>
                        <th>Sr.No.</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone number</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        studentData.map((student,index)=>(
                         <tr key={index}>
                            <td>{student._id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.phoneNumber}</td>
                            <td><IoEye /></td> 
                         </tr>
                        ))
                    }
                </tbody>
            </Table>
        </div>
    </DashboardLayout>
    </>
  )
}

export default Student