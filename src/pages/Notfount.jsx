import React from 'react'
import { Link } from 'react-router-dom'

const Notfount = () => {
  return (
    <div style={{textAlign:"center", }}>
        <h1>404 Not Fount</h1>
        <p>Your visited page not found. You may go home page.</p>
        <button className='btn-to-home'><Link to="/">Back to home page</Link></button>

    </div>
  )
}

export default Notfount