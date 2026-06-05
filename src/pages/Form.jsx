import React,{useState} from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Form = () => {

    const navigate = useNavigate()

    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [phone,setPhone] = useState("")
    const [dob,setDob] = useState("")
    const [city,setCity] = useState("")
    const [state,setState] = useState("")
    const [country,setCountry] = useState("")

    function handleForm(e){
        e.preventDefault()
        const userData = {name,email,phone,dob,city,state,country}
        axios.post("http://localhost:3000/phonedata",userData)
        .then(()=>{
            toast.success("Added Successfully..")
            setName("")
            setEmail("")
            setPhone("")
            setDob("")
            setCity("")
            setState("")
            setCountry("")
            navigate('/phonebook')
        })
        .catch(()=>{
            toast.error("Failed To Add..")
        })
    }

  return (
    <>
    <center>
        <h2 className='heading'>Enter Details</h2>
    </center>
    <center>
        <form className='form' onSubmit={handleForm}>
            <input className='input' type="text" placeholder='Enter Name' required value={name} onChange={(e)=>{setName(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter Email' required value={email} onChange={(e)=>{setEmail(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter Phone' required value={phone} onChange={(e)=>{setPhone(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter DOB' required value={dob} onChange={(e)=>{setDob(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter City' required value={city} onChange={(e)=>{setCity(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter State' required value={state} onChange={(e)=>{setState(e.target.value)}}/> <br />
            <input className='input' type="text" placeholder='Enter Country' required value={country} onChange={(e)=>{setCountry(e.target.value)}}/> <br />
            <div className="button">
                <button className='btn-1'>Add</button>
            </div>
        </form>
    </center>
    </>
  )
}

export default Form