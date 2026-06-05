import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const Data = () => {

  const { id } = useParams()  //  get id from URL
  const navigate = useNavigate()
  const [user, setUser] = useState(null)  //  null for single object

  useEffect(() => {
    axios.get(`http://localhost:3000/phonedata/${id}`)  //  fetch by id
    .then(x => setUser(x.data))
    .catch(err => console.log(err))
  }, [id])

  function handleUpdate() {
    navigate(`/updatedata/${id}`)  //  pass id to update page
  }

  function handleDelete(){
    axios.delete(`http://localhost:3000/phonedata/${id}`)
    .then((x)=>{
      toast.success( `${x.data.name} Profile Deleted Successfully...`)
      navigate('/phonebook')
    })
    .catch((err)=>{
      toast.error("Failed to Delete🙁")
    })
  }

   if (!user) return <h2>Loading...</h2>

  return (
    <>
      <center>
        <div className="details-card">
      <div className="avatar">{user.name?.charAt(0).toUpperCase()}</div>
      <h2 className="heading">Contact Details</h2>
      <div className="field"><span className="field-label">Name</span><span className="field-value">{user.name}</span></div>
      <div className="field"><span className="field-label">Email</span><span className="field-value">{user.email}</span></div>
      <div className="field"><span className="field-label">Phone</span><span className="field-value">{user.phone}</span></div>
      <div className="field"><span className="field-label">Date of Birth</span><span className="field-value">{user.dob}</span></div>
      <div className="field"><span className="field-label">City</span><span className="field-value">{user.city}</span></div>
      <div className="field"><span className="field-label">State</span><span className="field-value">{user.state}</span></div>
      <div className="field"><span className="field-label">Country</span><span className="field-value">{user.country}</span></div>
      <div className="btn-row">
        <button type="button" className="btn" onClick={handleUpdate}>Update</button>
        <button type="button" className="btn btn-delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
      </center>
    </>
  )
}

export default Data