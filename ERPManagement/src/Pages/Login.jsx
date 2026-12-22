import React, { useEffect, useState} from 'react'
import './CSS/Login.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'
const Login = () => {
 
    const [users, setUsers] = useState([]);
    const [otp, setOtp] = useState('');
    const [email, setEmail] = useState();
    const [step, setStep] = useState(1)
    const navigate = useNavigate();
    
    const fetchData = async ()=>{
        const res = await axios.get('/Data/Users.json')
        console.log(res.data)
        setUsers(res.data)
    }

    useEffect(()=>{
        fetchData();
    },[]);
    
    const sendOtp = ()=>{
        let existingUser =  users.find((e)=>e.email == email)
        
        if(email == existingUser?.email){
            setStep(2)
        }else{
            toast.warn("email not found ")
        }
    }
    const verifyOtp = ()=>{
        let existingUser = users.find((u)=>u?.email == email);
        if(existingUser.otp == otp){
            localStorage.setItem("token", existingUser.token)
            localStorage.setItem('role',existingUser.role)
            localStorage.setItem('number',existingUser.mobile)
            toast.success('🦄 login successfully!');
            navigate('/dashboard');
        }else{
            toast.error('Invalid OTP');
        }
    }
  return (
    <>
     <div className="login-container">
       <div className="login-outer">
        <h1>Login</h1>
        <input type="text" placeholder='Email' className='' onChange={(e)=>setEmail(e.target.value)}  /><br/><br/>
        {
            step === 2 ?
            <div>
            <input type='email' placeholder='Enter OTP' onChange={(e)=>setOtp(e.target.value)} /><br/><br/>
            </div> : ''
        }
        {
            step==2? <button onClick={verifyOtp}>Verify OTP</button>:<button onClick={sendOtp}>Send OTP</button>
        }
       </div>
     </div>
    </>
  )
}

export default Login