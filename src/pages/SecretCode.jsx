import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const SecretCode = () => {

    const navigate = useNavigate()

    const [code,setCode] = useState("")

    function handleInput(){
        if(code === "1234"){
            navigate('/phonebook')
        }
        else{
          navigate('*')
        }

    }

  return (
    <>
    <div className="secretcode">
        <center>
            <h1 className='heading'>Secret Code</h1>
            <input  className='code' type="text" placeholder='Enter Code' required value={code} onChange={(e)=>{setCode(e.target.value)}} /><br />
            <button onClick={handleInput} className='btn-1'>Enter</button>
        </center>
    </div>
    </>
  )
}

export default SecretCode