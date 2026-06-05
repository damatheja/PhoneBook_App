import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const PhoneBook = () => {

    const navigate = useNavigate()

    const [userdata,setUserData] = useState([])

    function fetchData(){
        axios.get("http://localhost:3000/phonedata")
        .then(x => setUserData(x.data))
        .catch((err)=>console.log(err))
    }

    useEffect(()=>{
        fetchData()
    },[])

    function handleForm(){
        navigate('/form')
    }

    function handleView(id){
        navigate(`/data/${id}`)
    }
  return (
    <>
    <div className="phonebook">
       <center>
         <h1 className='heading'>Contacts</h1> <br />
        <button className='btn-1' onClick={handleForm}>Add</button>
        {userdata.map((x) => {
            return (
            <div className="cards" key={x.id}>
                <div className="profile-card">
                <h2>{x.name}</h2>
                <button onClick={()=> handleView(x.id)} className="btn-1">View</button>
                </div>
            </div>
    );
  })}
       </center>
    </div>
    </>
  )
}

export default PhoneBook