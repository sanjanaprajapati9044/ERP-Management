import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import './CSS/TeacherClasses.css'
import axios from 'axios'
import Subject from '../AdminPages/Subject'
import { Table } from 'react-bootstrap'
const TeacherClasses = () => {
  const [classes, setClasses] = useState([])

 

  useEffect(()=>{
    const fetchClass  = async ()=>{
      const number = localStorage.getItem('number');
      try{
        const res = await axios.get('/Data/ClassDetails.json')
        const arr = [];

        res.data.forEach((item) => {
          item?.subject.forEach((s)=>{
            if(s.teacherPhone == number){
              arr.push({class:item.class, subject:s.subject})
            }
          })
        });

        setClasses(arr);
        console.log(classes)
      }catch(error){
        console.log(error)
    }
  }
  fetchClass();
  
  console.log(classes)
  },[])
  return (
    <>
    <DashboardLayout>
        <div className="teacher-class-header">
          <h4>My Classes</h4>
        </div>
         <div className="teacher-class-table">
          <Table cellPadding='0' cellSpacing='0' striped bordered>
            <thead>
              <tr>
              <th>Sr. No.</th>
              <th>Class</th>
              <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {
              classes.map((c,i)=>(
                <tr key={i} >
                  <td>{i+1}</td>
                  <td>{c.class}</td>
                  <td>{c.subject}</td>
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

export default TeacherClasses