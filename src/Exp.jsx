import React from 'react'
import Home from './Home-page/Home'

export default function Exp() {
  return (
    <div>
       <Route path="/Home" element={<Home />} />
    </div>
  )
}
