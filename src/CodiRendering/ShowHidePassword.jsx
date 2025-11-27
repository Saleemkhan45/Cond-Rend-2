import React, { useState } from 'react'

const ShowHidePassword = () => {
    const [show, setShow] = useState(false);
  return (
    <div>
        <h2>Show & Hide Password</h2>
        <input type={show ? "text" : "password"} 
          placeholder='Enter Password'
        
        />

        <br /> <br />
        <button onClick={() => setShow(!show)}>{show ? "hide" : "show"} password</button>
    </div>
  )
}

export default ShowHidePassword