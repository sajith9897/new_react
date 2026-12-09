import { createBrowserRouter } from "react-router-dom";
import Aboutus from "./Aboutus";
import App from "../App";
import Contactus from "./Contactus";
import Signup from "./signup";
import Login from "./login";
import ListPost from "./blog/ListPost";
import CreatePost from "./blog/CreatePost";
import ViewPost from "./blog/Viewpost";
import Crud from "./Crud";

const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/aboutus", element: <Aboutus /> },
    { path: "/contactus", element: <Contactus /> },
    { path: "/signup", element: <Signup /> },
    { path: "/login", element: <Login /> },
    { path: "/crud", element: <Crud /> },
    { path: "/blog/posts", element: <ListPost /> },
    { path : 'blog/posts/create' , element : <CreatePost/> },
    { path: 'blog/posts/:postId', element: <ViewPost/>},
]);

export default router;