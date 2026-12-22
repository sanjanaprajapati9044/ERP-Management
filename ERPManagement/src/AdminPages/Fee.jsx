import React, { useState, useEffect } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import './CSS/Fee.css'
import axios from 'axios'
import {Table} from 'react-bootstrap'

const Fee = () => {
  const [student, setStudent] = useState([])
  const [searchedStudents, setsearchedStudents] = useState([])
  const [search, setSearch] = useState('')
  const [allFee, setAllFee] = useState([]);
  const [searchedFee, setsearchedFee] = useState([]);
  const [duePay, setDuePay] = useState(null)
  const [dueFee, setDueFee] = useState('')

  const fetchStudents = async()=>{
    try{
      const res = await axios.get('/Data/Student.json')
      setStudent(res.data)
    }catch(error){
      console.log(error)
    }
  }

  const fetchFee = async () => {
    try{
      const res = await axios.get('/Data/Fee.json')
      setAllFee(res.data)   
    }catch(error){
      console.log(error)
    }
  }
  
 console.log(duePay)
 console.log(dueFee)

  useEffect(()=>{
    fetchStudents ();
    fetchFee();
  },[])

  useEffect(()=>{
   if(allFee.length > 0 && searchedStudents?.regNo){
    const fee = allFee.filter((f)=>f.regNo === searchedStudents?.regNo)
    setsearchedFee(fee)
   }
  },[allFee, searchedStudents])

  const handleSearch = () => {
    let st = student.find((t)=>t.name === search || t.email === search || t.regNo === search ||  t.phoneNumber === search )
    setsearchedStudents(st)
    
  }
   const handleSetPay=(f)=>{
    setDuePay(f)
    setDueFee(string(Number(f.amount)-Number(f.paidAmount)))
   }

   const collectFee = () =>{
    const option = {
      key :'rzp_test_6kz5nGEzi8uXRw',
      amount :Number(dueFee) * 100,
      currency :'INR',
      name :'ERP Management',
      description:"Fee Payment",
      image :'/Images/ErpLogo.png',
      handler:function(response){
        alert("Payment successful");
      },
      theme:{
        color:'#053c11',
      },
      modal:{
        ondismiss:()=>{
         alert("Payment Cancelled");
        }
      }
    }

   const razorpay = new window.Razorpay(option);
   razorpay.open()
  }


  return (
    <DashboardLayout>
      {/* fee header */}
        <div className="fee-header">
          <h4>Fees page</h4>
        </div>

      {/* fee searchbar */}
        <div className="fee-searchbar">
          <input type="text" placeholder='search by name/email/reg no./mobile number' onChange={(e) => setSearch(e.target.value)} />
          <button onClick={()=>handleSearch()} className="">Search</button>
        </div>
      
      {/* Fee student details  */}
        <div className="fee-student-details">
          <label htmlFor="">Register No.:  &nbsp;<span>{searchedStudents?.regNo}</span></label>
          <label htmlFor="">Student's name: &nbsp;<span>{searchedStudents?.name}</span></label>
          <label htmlFor="">Student's profile:</label>
          <label htmlFor="">Father's name: &nbsp;<span>{searchedStudents?.fatherName}</span> </label>
          <label htmlFor="">Current class: &nbsp;<span>{searchedStudents?.currentClass}</span></label>
        </div>

        {/*fee tables  */}
        <div className='fee-table-container'>
          <Table className="fee-table" striped bordered>
            <thead>
              <tr>
                <th>Reg.No.</th>
                <th>Fee Name</th>
                <th>Fee Type</th>
                <th>Paid Amount</th>
                <th>Due Amount</th>
                <th>Action</th>
              </tr>
            </thead>  
            <tbody>
              {
                searchedFee.map((f)=>(
                  <tr key={f._id} className="">
                    <td>{f.regNo}</td>
                    <td>{f.feeType}</td>
                    <td>{f.paymentType} ({f?.feeMonth})</td>
                    <td>{f.paidAmount}</td>
                    <td>{f.amount - f.paidAmount}</td>
                    <td>{ f.amount - f.paidAmount === 0 ? 'No-dues':<button onClick={()=>handleSetPay(f)}>Pay</button>}</td>
                 </tr>
               ))
              }
            </tbody>
          </Table>
        </div>

         {/* fee details */}
          <div className="fee-details-container">
            <h4>Fee Details</h4>
            <div className="fee-details">
              <div className="fee-details-child">
                <p className="">Total fee</p>
                <input type="text" className="" value={duePay?.amount} disabled/>
              </div>
              <div className="fee-details-child">
                <p className="">Fee Type</p>
                <input type="text" className="" value={duePay?.paymentType} disabled/>
              </div>
            </div>
            <div className="fee-details">
              <div className="fee-details-child">
                <p className="">Paid amount</p>
                <input type="text" className="" value={duePay?.paidAmount} disabled/>
              </div>
              <div className="fee-details-child">
                <p className="">Due Fee</p>
                <input type="text" className="" value={duePay?.amount - duePay?.paidAmount} onChange={(e)=>setDueFee(e.target.value)}/>
              </div>
            </div>
            <button className="" onClick={collectFee}>Collect Fee</button>
          </div>
    </DashboardLayout>
  )
}

export default Fee