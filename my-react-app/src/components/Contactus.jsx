import React from 'react';
import { Link } from "react-router-dom";

function Contactus() {
    return (
<div>
     <h1 className="text-dark">Contact Us</h1>
     <p>
         call
     </p>
      <p>
          email
     </p>
      <Link to="/" > Go Home </Link>
      <Link to="/aboutus" > About Us </Link>
 </div>
);
}

export default Contactus;