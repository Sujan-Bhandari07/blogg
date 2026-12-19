import React from 'react'
import {Link, Outlet, useLocation, useNavigate} from "react-router-dom"
import "../styles/Layout.css"
import logo from "../assets/logo.svg"
import arrow from "../assets/arrow.svg"
import user from "../assets/user_icon.svg"
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../services/Userslice'
import { useLogoutMutation, userApi } from '../services/Userapi'
import { blogApi } from '../services/Blogapi'
import toast from 'react-hot-toast'
const Layout = () => {


 const{isauth} =useSelector(state=>state.user)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location =useLocation()
  const [logoutUser] = useLogoutMutation()

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap()
    } catch (error) {
      toast.error(error?.data?.message || 'Could not end the server session')
    }
    dispatch(logout())
    dispatch(userApi.util.resetApiState())
    dispatch(blogApi.util.resetApiState())
    navigate("/login")
  }
  return (
<div className="layout">
<nav>

    <img className="brand-logo" onClick={()=>navigate("/")} src={logo} alt="Blogg home" />

    {isauth ? (
      <div className="user-menu">
        <img className="ion" src={user} alt="" />
        <div className="ab">
          <button type="button" onClick={handleLogout}>Logout</button>

          {!location.pathname.includes("/dashboard") && !location.pathname.includes("/add") && !location.pathname.includes("/list") && <button type="button" onClick={()=>navigate("/dashboard")} >Dashboard</button>}
          
         <Link to="/verify-otp">Verify account</Link>
        </div>
      </div>
    ) : location.pathname !== "/login" ? (
      <button onClick={()=>navigate("/login")} className="login">Login<img src={arrow} alt="" /></button>
    ) : null}


    
    </nav>
      <Outlet/>
</div>
  )
}

export default Layout