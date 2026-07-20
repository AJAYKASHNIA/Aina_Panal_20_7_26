 import React from 'react'
import { Routes, Route } from 'react-router-dom'
 
import Layout from '../AllLayout/Layout'
import MemberDashboard from '../MemberDashboard'


function MemberRole() {

  return (

    <Routes>
<Route element={<Layout />}>
      <Route path="/" element={<MemberDashboard />} />

</Route>

      

    </Routes>
  )
}

export default MemberRole