import React from 'react';
import { Link } from "react-router-dom";

function Login() {
    return (
<div>
     <h1 className="text-dark">Login</h1>
     <p>Username</p>
     <p>email</p>
      <hr />

      <Link to="/" > Go Home </Link>
      <Link to="/aboutus" > About Us </Link>
      <Link to="/contactus" > Contact Us </Link>
      <Link to="/signup" > SignUp </Link>
 </div>
);
}

export default Login;