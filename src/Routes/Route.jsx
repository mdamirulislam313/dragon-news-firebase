import { createBrowserRouter } from "react-router";
import HomeLayOuts from "../LayOuts/HomeLayOuts";
import Home from "../LayOuts/Components/Pages/Home";
import CategoryNames from "../LayOuts/Components/Pages/CategoryNames";

const router = createBrowserRouter(
    [
        {
           path:"/",
           element: <HomeLayOuts></HomeLayOuts>,
           children: [
             {
           path:"",
           element: <Home></Home> 
        },
        
        {
           path:"/category/:id",
           element: <CategoryNames></CategoryNames>,
           loader: ()=> fetch('/public/news.json')
        },
           ]},
       
        
        {
           path:"/*",
           element: <h2>Error404</h2> 
        },
    ])
    export default router;