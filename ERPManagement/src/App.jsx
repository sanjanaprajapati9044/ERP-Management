import React  from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import {ToastContainer} from 'react-toastify'
import AdminSettings from './AdminPages/AdminSettings'
import Fee from './AdminPages/Fee'
import Registration from './AdminPages/Registration'
import Subject from './AdminPages/Subject'
import Teachers from './AdminPages/Teachers'
import AllClasses from './AdminPages/AllClasses'
import Student from './AdminPages/Student'
import TeacherClasses from './TeacherPages/TeacherClasses'
import MyDashboard from './TeacherPages/MyDashboard'
import Profile from './TeacherPages/Profile'
const App = () => {
  return (
   <>
   <Router>
    <Routes>
    <Route path='/' element={<Login />}/>
    <Route path='/login' element={<Login />}/>
    <Route path='/dashboard' element={<Dashboard />}/>
    <Route path='/settings' element={<AdminSettings/>}/>
    <Route path='/fees' element={<Fee />}/>
    <Route path='/subjects' element={<Subject />}/>
    <Route path='/teachers' element={<Teachers/>}/>
    <Route path='/registration' element={<Registration />}/>
    <Route path='/class' element={<AllClasses />}/>
    <Route path='/students' element={<Student />} />

    {/* Teacher Start */}
    <Route path='/myClass' element={<TeacherClasses />} />
    <Route path='/myDashboard' element={<MyDashboard />} />
    <Route path='/profile' element={<Profile />} />
    {/* Teacher End */}
    </Routes>
   </Router>
      <ToastContainer
          position="top-right"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          
      />
   </>
  )
}

export default App