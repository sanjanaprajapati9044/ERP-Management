import React,{useState,useEffect} from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { MdModeEdit } from "react-icons/md";
import Table from 'react-bootstrap/table'
import { AiFillDelete } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
const Teachers = () => {
  const [modalShow, setsetModalShow] = useState(false)
  const [teachers, setTeachers] = useState([])
  
    const fetchSubject = async () => {
      try{
        const res = await axios.get('/Data/Teachers.json')
        setTeachers(res.data)
      }catch(error){
        console.log(error.message)
      }
    }
  
    useEffect(()=>{
      fetchSubject();
    },[])
  return (
    <>
    <DashboardLayout>
         <div  className="subject-header">
          <h4>All Teachers</h4>
          <button onClick={()=>setsetModalShow(true)}>Create Teachers</button>
          </div>

          {/* Teacher Table */}
          <Table className='subjects-table' cellSpacing="0" cellPadding="0" striped bordered>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Mobile No.</th>
              <th>Action</th>
            </tr>
            </thead>
            
            <tbody>
            {
              teachers.map((teacher, index) => (
                <tr key={index}>
                  <td>{teacher._id}</td>
                  <td> {teacher.name}</td>
                  <td> {teacher.mobile}</td>
                  <td>
                    <button><MdModeEdit /></button>
                    <button> <AiFillDelete /></button></td>
                </tr>
              ))
            } 
            </tbody>
          </Table>

          {/* Subject header Modal  */}
          <Modal show={modalShow} onHide={()=>setsetModalShow(false)} centered>
            <Modal.Header className='subject-modal-header'>
              <Modal.Title>
               <h3>Create teacher</h3>
              </Modal.Title>
              <button onClick={()=>setsetModalShow(false)}><RxCross1 /></button>
            </Modal.Header>
            <Modal.Body className='subject-modal-body'>
              <input type="text" placeholder='Add Teachers' />
              <button>Add</button>
            </Modal.Body>
            <Modal.Footer>
              
            </Modal.Footer>
          </Modal>
          
       
    </DashboardLayout>
    </>
  )
}

export default Teachers