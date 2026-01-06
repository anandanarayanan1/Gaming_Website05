import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./Login.css"

export default function Login() {
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
   const navigate=useNavigate();

    const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    
    if (!storedUser) {
      alert('No user found! Please sign up first.');
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      alert('Login successful!');
      navigate('/Welcome');
    } else {
      alert('Invalid email or password!');
    }
  };

  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h2 className='log'>Login</h2>
      <form onSubmit={handleLogin}>
      <input type="email"
       placeholder='Enter email'
       value={email}
       onChange={(e)=>setEmail(e.target.value)}/> <br /><br />

       <input type='password'
       placeholder='Enter password' 
       value={password}
       onChange={(e)=>setPassword(e.target.value)}/> <br /> <br />

       <button type='submit'>Login</button>
       </form>
    </div>
  )
}
