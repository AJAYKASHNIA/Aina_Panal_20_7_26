 import { useState } from 'react'
import { UserProvider } from "./componats/UserContext";
import Login from './componats/Login'
import Layout from './componats/AllLayout/Layout'
import RoleProtected from './componats/RoleProtected'
import Dashboard from './componats/Dashboard'
import MemberRegister from './componats/MemberRegister'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import StateList from './componats/Location/StateList'
import DistrictList from './componats/Location/DistrictList'
import CityList from './componats/Location/CityList'
import BlockList from './componats/Location/BlockList'
import MasterType from './componats/Master/MasterType'
import MasterTypeDetail from './componats/Master/MasterTypeDetail'
import MemberRequestList from './componats/Member/MemberRequestList'
import MemberRejectList from './componats/Member/MemberRejectList'
import CorporateRequestList from './componats/Corporate/CorporateRequestList'
import CorporateRejectList from './componats/Corporate/CorporateRejectList'
import CorporateRegister from './componats/CorporateRegister'
import ConfirmMemberList from './componats/Member/ConfirmMemberList'
import UpdateMemberdetails from './componats/Member/UpdateMemberdetails'
import WebsiteDataCreate from './componats/WebsitePanal/WebsiteDataCreate'
import WebsiteDataList from './componats/WebsitePanal/WebsiteDataList'
import WebsiteDataUpdate from './componats/WebsitePanal/WebsiteDataUpdate'
import MemberDashboard from './componats/MemberRole/MemberDashboard'
import Profile from './componats/MemberRole/Profile';
import Success from './componats/Success';
import RenewSession from './componats/MemberRole/RenewSession';
import ChangePassword from './componats/MemberRole/ChangePassword';
import UserProfile from './componats/Member/UserProfile';
import PendingPayment from './componats/Member/PendingPayment';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Login />} />
          <Route path="/register" element={<MemberRegister />} />
          <Route path="/corporateregister" element={<CorporateRegister />} />
          <Route path="/success" element={<Success />} />

          {/* 🔥 ADMIN PROTECTED AREA */}
          <Route
            element={
              <RoleProtected allowedRole="Admin">
                <Layout role="Admin" />
              </RoleProtected>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/statelist" element={<StateList />} />
            <Route path="/districtlist" element={<DistrictList />} />
            <Route path="/citylist" element={<CityList />} />
            <Route path="/blocklist" element={<BlockList />} />
            <Route path="/mastertype" element={<MasterType />} />
            <Route path="/mastertypedetail" element={<MasterTypeDetail />} />
            <Route path="/memberrequestlist" element={<MemberRequestList />} />
            <Route path="/confirmmemberlist" element={<ConfirmMemberList />} />
            <Route path="/memberrejectlist" element={<MemberRejectList />} />
            <Route path="/update-member/:id" element={<UpdateMemberdetails />} />
            <Route path="/corporatememberrequestlist/:id" element={<CorporateRequestList />} />
            <Route path="/corporatememberrejectlist" element={<CorporateRejectList />} />
            <Route path="/websites" element={<WebsiteDataCreate />} />
            <Route path="/websitesdatalist" element={<WebsiteDataList />} />
            <Route path="/websitesdataupdate/:id" element={<WebsiteDataUpdate />} />
            <Route path="/user-profile/:id" element={<UserProfile />} />
            <Route path="/pending-payment" element={<PendingPayment />} />

          </Route>

          {/* MEMBER AREA */}
          <Route
            element={
              <RoleProtected allowedRole="Member">
                <Layout role="Member" />
              </RoleProtected>
            }
          >
            <Route path="/mdashboard" element={<MemberDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/renewal" element={<RenewSession />} />
            <Route path="/changepassword" element={<ChangePassword />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App