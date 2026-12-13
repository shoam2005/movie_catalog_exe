import React from 'react'
import { NavLink, Outlet } from "react-router";
import { useAuth } from "../auth.jsx";

export default function Layout() {
    const { user, logout } = useAuth();
    return (
        <div>

            <nav >
                <NavLink to="/" >
                    Home
                </NavLink>
                <NavLink to="/movies" >
                    Movies
                </NavLink>
                {user ? (
          <>
            <span>hello, {user}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
            </nav>


            <Outlet />

        </div>
    )
}
