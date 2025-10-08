import { createBrowserRouter } from "react-router";
import Root from "../Component/Root";
import ErrorPages from "../Pages/ErrorPages";
import Home from "../Pages/Home";
import App from "../Pages/App";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";

export const Router=createBrowserRouter([
    {
        path:'/',
        element:<Root></Root>,
        errorElement:<ErrorPages></ErrorPages>,
        children:[
            {   
                index:true,
                path:'/',
                element:<Home></Home>
            },
            {   
                path:'/app',
                element:<App></App>
            },
            {   
                path:'/app/:id',
                element:<AppDetails></AppDetails>
            },
            {   
                path:'/installation',
                element:<Installation></Installation>
            }
        ]
    }
])