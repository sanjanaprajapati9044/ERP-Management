import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import './CSS/Subject.css'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Table from 'react-bootstrap/table'
import { MdModeEdit } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
const Subject = () => {
  const [modalShow, setsetModalShow] = useState(false)
  const [subjects, setSubjects] = useState([])

  const fetchSubject = async () => {
    try{
      const res = await axios.get('/Data/Subjects.json')
      setSubjects(res.data)
      console.log(res.data)
    }catch(error){
      console.log(error.message)
    }
  }

  useEffect(()=>{
    fetchSubject();
  },[])
  return (
    <DashboardLayout>
        <div  className="subject-header">
          <h4>All Subjects</h4>
          <button onClick={()=>setsetModalShow(true)}>Create subject</button>
        </div>

        {/* subject Table */}
        <Table className='subjects-table' cellSpacing="0" cellPadding="0" striped bordered>
         <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
          </thead>
          
          <tbody>
          {
            subjects.map((subject) => (
              <tr>
                <td>{subject._id}</td>
                <td> {subject.subject}</td>
                <td>
                  <button><MdModeEdit /></button>
                  <button> <AiFillDelete /></button>
                </td>
              </tr>
            ))
          } 
          </tbody>
        </Table>


          {/* Subject header Modal  */}
          <Modal show={modalShow} onHide={()=>setsetModalShow(false)} centered>
            <Modal.Header className='subject-modal-header'>
              <Modal.Title>
               <h3>Create subject</h3>
              </Modal.Title>
              <button onClick={()=>setsetModalShow(false)}><RxCross1 /></button>
            </Modal.Header>
            <Modal.Body className='subject-modal-body'>
              <input type="text" placeholder='Subject Name' />
              <button>Add</button>
            </Modal.Body>
            <Modal.Footer>
              
            </Modal.Footer>
          </Modal>    
    </DashboardLayout>
  )
}

export default Subject