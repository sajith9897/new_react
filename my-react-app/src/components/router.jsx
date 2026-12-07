import { createBrowserRouter } from "react-router-dom";
import Aboutus from "./Aboutus";
import App from "../App";
import Contactus from "./Contactus";
import Signup from "./signup";

const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/aboutus", element: <Aboutus /> },
    { path: "/contactus", element: <Contactus /> },
    { path: "/signup", element: <Signup /> },
]);

export default router;