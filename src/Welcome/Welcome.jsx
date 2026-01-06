import React from 'react'

export default function Welcome() {
    const username = localStorage.getItem('username');
  const password = localStorage.getItem('password');

  return (
    <div style={{ textAlign: 'center', marginTop: '90px',color:"white" ,marginLeft:"-3vw"}}>
      <h2>Welcome Page</h2>
      <p>Welcome, <strong>{username}</strong>!</p>
      <p>Your password (Anand): <strong>{password}</strong></p>
    </div>
  );
 
}
