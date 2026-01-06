import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./Signin.css"

export default function Signin() {
    const[username,setUsername]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');

    const navigate =useNavigate();

    const handleChange=()=>{
        if(!username || !email || !password ){
        alert('please fill all the fields!');
        return;
       };
       
       const userData={username,email,password};
       localStorage.setItem ('user',JSON.stringify (userData));
       alert('submit successfuly!');
       navigate('/login');
    }

  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h2 className='sign'>SignIn</h2>
      <form onSubmit={handleChange}>
      <input type="text"
      placeholder='Enter UserName'
      value={username} 
      onChange={(e)=>setUsername(e.target.value) }/> <br /> <br /> 


      <input type='email'
      placeholder='Enter Email'
      value={email}
      onChange={(e)=>setEmail(e.target.value)} /> <br /><br />

      <input type='password'
      placeholder='Enter Password' 
      value={password}
      onChange={(e)=>setPassword(e.target.value)}/> <br /> <br />

      <button type='submit'>SignIn</button>
      </form>
    </div>
  )
}