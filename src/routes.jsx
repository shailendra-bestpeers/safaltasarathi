import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import ClarityCompass from "./pages/ClarityCompass";
import BlogRouter from "./routers/blog/BlogRouter";
import Blog03 from "./components/BlogSection/pages/blogs/Blog03/Blog03";
// import ClarityCompass from "./pages/ClarityCompass";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,        
    children: [
      {
        index: true,
        element: <Home />    
      },
      {
        path:"/clarity-compass",
        element:<ClarityCompass/>
      },
      {
  path: "/blog/:blogId",
  element: <Blog03 />
}

    ]
  }
]);

export default router;
