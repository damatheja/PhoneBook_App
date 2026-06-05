import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <>
    <div className="nav">
        <div className="left">
            <h1>Logo</h1>
        </div>
        <div className="right">
            <Link className='link' to={"/"}><h2>Home</h2></Link>
            <Link className='link' to={'/phonebook'}><h2>PhoneBook</h2></Link>
            {/* <Link className='link' to={'/data'}><h2>Data</h2></Link>
            <Link className='link' to={"/updatedata"}><h2>UpdateData</h2></Link> */}
        </div>
    </div>
    </>
  )
}

export default Navbar