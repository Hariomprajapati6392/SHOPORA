
import React,{useEffect} from 'react'
import { createBrowserRouter, RouterProvider } from "react-router"
// https://estore-00do.onrender.com/
import "./App.css"
import Header from './components/Header/Header'
import Home from './components/Pages/Home';
import Men from './components/Pages/Men';
import Women from './components/Pages/Women';
import Kids from './components/Pages/Kids';
import Accessories from './components/Pages/Accessories'
import Contact from './components/Pages/Contact'
import About from './components/About/About'
import Privacy from './components/Privacy/Privacy'
import ReturnRefund from './components/ReturnRefund/ReturnRefund'
import { CartProvider } from './components/Context/CartContext'
import Cart from './components/Cart/Cart';
import Login from './components/Login/Login';
import Register from './components/Registation/Register';


const App = () => {

  const routers = createBrowserRouter([
  {
    path: "/",
    element: <Header/>,
    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "Men",
        element: <Men/>
      },
      {
        path: "Women",
        element: <Women/>
      },
      {
        path: "Kids",
        element:<Kids/>
      },
      {
        path:"Accessories",
        element:<Accessories/>
      },
      {
        path: "Contact",
        element: <Contact/>
      },
      {
        path: "About",
        element: <About/>
      },
       {
        path: "Privacy",
        element: <Privacy/>
      },
       {
        path: "ReturnRefund",
        element: <ReturnRefund/>
      },
      {
        path: "Cart",
        element: <Cart/>
      },{
        path:"Login",
        element:<Login/>
      },{
        path:"Register",
        element:<Register/>
      }
    ]
  },{
     basename: "/SHOPORA"
  }
])

 useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)
  }, [])

 
  return (<>

<CartProvider>
<RouterProvider router={routers}/>

</CartProvider>
  </>
  )
}



export default App


