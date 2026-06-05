import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const UpdateData = () => {
    const navigate = useNavigate()

    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [phone,setPhone] = useState("")
    const [dob,setDob] = useState("")
    const [city,setCity] = useState("")
    const [state,setState] = useState("")
    const [country,setCountry] = useState("")


    const {id} = useParams()   // to fetch that url we use params, that url contains data in object, so we use {} to store the data
    useEffect(()=>{
        axios.get(`http://localhost:3000/phonedata/${id}`)  // based on id we r fetching data and storing in UI(to display that data on ui)
        .then((x)=>{
            setName(x.data.name)
            setEmail(x.data.email)
            setPhone(x.data.phone)
            setDob(x.data.dob)
            setCity(x.data.city)
            setState(x.data.state)
            setCountry(x.data.country)
        })
    },[])

    function handleUpdate(e){
        e.preventDefault()
        let newData = {name, email,phone,dob,city,state,country}
        axios.put(`http://localhost:3000/phonedata/${id}`,newData)  // to update that data
        .then(()=>{
            toast.success("Updated Successfully..")
            navigate(`/data/${id}`)
        })
        .catch((err)=>{
            toast.error("Failed to Updated🙁")
        })
    }
  return (
    <>
    <center><h2 className='heading'>Update Student</h2></center>
    <center>
        <form className='form' onSubmit={handleUpdate}>
            <div>
                <input className='input' type="text"  required value={name} onChange={(e)=>{setName(e.target.value)}}/><br />
                <input className='input' type="text"  required value={email} onChange={(e)=>{setEmail(e.target.value)}}/><br />
                <input className='input' type="text"  required value={phone} onChange={(e)=>{setPhone(e.target.value)}}/><br />
                <input className='input' type="text" required value={dob} onChange={(e)=>{setDob(e.target.value)}}/><br />
                <input className='input' type="text" required value={city} onChange={(e)=>{setCity(e.target.value)}}/><br />
                <input className='input' type="text"  required value={state} onChange={(e)=>{setState(e.target.value)}}/><br />
                <input className='input' type="text"  required value={country} onChange={(e)=>{setCountry(e.target.value)}}/><br />
            </div>
            <div>
                <button className='btn-1'>Update</button>
            </div>    
        </form>
    </center>
    </>
  )
}

export default UpdateData