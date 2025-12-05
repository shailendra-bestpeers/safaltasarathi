import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import ClarityCompass from "./pages/ClarityCompass";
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
      }
    ]
  }
]);

export default router;
