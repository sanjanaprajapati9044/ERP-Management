import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import '../AdminPages/CSS/Registration.css'
import axios from'axios'
import { MdReduceCapacity } from 'react-icons/md'
const Registration = () => {

  const [classDetails, setclassDetails] = useState([]);
  const [selectedClass, setselectedClass] = useState('')

  let selectedFee = classDetails?.find((f)=>
    // return console.log(f.class,selectedClass )
    f.class === selectedClass
  )
  console.log(selectedFee)
  const totalFee = selectedFee?.fee?.reduce((accu,t)=>accu + t.amount,0)
  console.log(totalFee)
  const fetchClassDetails = async () =>{
    const res = await axios.get('/Data/ClassDetails.json')
    setclassDetails(res.data);
    console.log(classDetails, res.data)
  }

  useEffect(()=>{
    fetchClassDetails();
  },[])
  return (
    <DashboardLayout>
        <div  className="registration-header">
          <h4>Add Students</h4>
        </div>
        <div className="registration-info">
          <p>Registration  Date:&emsp;<span>{new Date().toISOString().split('t')[0]}</span>
          </p>
          <p>Registartion Number:&emsp;<span> Auto</span>
         </p>
          <p>Session:&emsp;<span> 2026-2027</span>
         </p>
        </div>
        <div className="registration-container">
          <h3>Personal Information</h3>
          <div className="registration-container-inner">
            <div className="registration-inner-box">
              <label >Student Name</label>
              <input type="text" placeholder='Student Name' />
            </div>
            
            <div className="registration-inner-box">
              <label >Photo</label>
              <input type="file" placeholder='' />
            </div>
            
            <div className="registration-inner-box">
              <label >Adhaar Number (optional)</label>
              <input type="number" placeholder='' />
            </div>

           <div className="registration-inner-box">
             <label >Student DOB</label>
             <input type="date" placeholder='Student DOB' />
           </div>

            <div className="registration-inner-box">
              <label >Gender</label>
              <label ><input type="radio" name='gender'/>Male</label>
              <label ><input type="radio" name='gender'/>Female</label>
            </div>
            
            <div className="registration-inner-box">
              <label >Student Phone Number</label>
              <input type="tel" placeholder='Student Phone NUmber' />
            </div>

            <div className="registration-inner-box">
              <label >Student Email</label>
              <input type="email" placeholder='Student Email' />
            </div>
            
            <div className="registration-inner-box">
              <label >Father's Name</label>
              <input type="text" placeholder="Father's Name" />
            </div>

            <div className="registration-inner-box">
              <label >Mother's Name</label>
              <input type="text" placeholder="Mother's Name" />
            </div>

            <div className="registration-inner-box">
              <label >Address</label>
              <input type="text" placeholder='Address' />
            </div>

            <div className="registration-inner-box">
              <label >Category</label>
              <select name="" id="">
                <option value="--">Select category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
              </select>
            </div>

            <div className="registration-inner-box">
              <label >Class</label>
              <select name="class" id="" onChange={(e)=>setselectedClass(e.target.value)}>
                {classDetails.map((c)=>(
                  <option key={c._id} value={c.class}>{c.class}</option>
                ))
                }
              </select>
            </div>
          </div>
            
            <div className="registration-inner-box ">
              <h5>Last School Information</h5>
              <div className="last-school-info">
                <div className="last-school-child">
                  <label >Last School Name</label>
                  <input type="text" placeholder='Last School Name' />
                </div>
                <div className="last-school-child">
                  <label >Last School Class</label>
                  <input type="text" name='lastSchoolClass' placeholder='Last School Class' />
                </div>
              </div>
            </div>

            
            
          <div className="registration-inner-box">
            <h5 className="">Fee details</h5>
            {
              selectedFee?.fee.map((f,index)=>
                <div key={index} className="">
                  <span>{f.feeType}</span>
                  <span>{f.amount}</span>
                  <span>{f.paymentMethod}</span>
                </div>
              )
            }
          </div>
          <div className="registration-inner-box">
            <h5>Total Fee</h5>
          </div>
          
        </div>
    </DashboardLayout>
  )
}

export default Registration