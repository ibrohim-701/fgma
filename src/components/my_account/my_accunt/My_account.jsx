import React from 'react'
import "./myAccount.css"

const My_account = () => {
  return (
    <div className='my_account'>
         
    <div className='my_account-text'>
        <h4>Manage My Account</h4>
        <p>My profile</p>
        <p>Address book</p>
        <p>My Payment Options</p>
        <h4>My Orders</h4>
        <p>My Results</p>
        <p>My Cancellations</p>
        <h4>My Wishlist</h4>
    </div>
    
  <div className="card">
    <h2 className="title">Edit Your Profile</h2>

    <div className="grid">
      <form className="field">
        <label>First Name</label>
        <input type="text" placeholder="Md" />
      </form>

      <form className="field">
        <label>Last Name</label>
        <input type="text" placeholder="Rimel" />
      </form>
    </div>

    <div className="grid">
      <form className="field">
        <label>Email</label>
        <input type="email" placeholder="rimell111@gmail.com" />
      </form>

      <form className="field">
        <label>Address</label>
        <input
          type="text"
          placeholder="Kingston, 5236, United State"
        />
      </form>
    </div>

    <form className="password-section">
      <h3>Password Changes</h3>
      <input type="password" placeholder="Current Password" />
      <input type="password" placeholder="New Password" />
      <input type="password" placeholder="Confirm New Password" />
    </form>

    <div className="actions">
      <button className="cancel">Cancel</button>
      <button className="save">Save Changes</button>
    </div>
  </div>
</div>

  )
}

export default My_account