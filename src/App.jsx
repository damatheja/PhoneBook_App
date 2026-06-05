import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Data from './pages/Data'
import PhoneBook from './pages/PhoneBook'
import SecretCode from './pages/SecretCode'
import UpdateData from './pages/UpdateData'
import Form from './pages/Form'
import Error from './pages/Error'



const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<SecretCode/>}/>
      <Route path='/phonebook' element={<PhoneBook/>}/>
      <Route path='/data/:id' element={<Data/>}/>
      <Route path='/updatedata/:id' element={<UpdateData/>}/>
      <Route path='/form' element={<Form/>}/>
      <Route path='*' element={<Error/>}/>
    </Routes>

    </>
  )
}

export default App