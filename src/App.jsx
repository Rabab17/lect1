import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import imgMedical from "./assets/medicl.webp"
import Login from './component/login'
import TestLogin from './component/TestLogin/TestLogin'
import Context from './component/Context'




function App() {

  return (
    <>
   

     {/* <img src='./medicl.webp'/>
     <img src={imgMedical} />
     <label htmlFor="inp"></label>
     <input type="text" id="inp"/>
     <p className="hamada"></p> */}
     {/* <Login/> */}
       {/* <img src='./favicon.svgjkhutyutytyryt' /> */}
      {/* <BrowserRouter>
  
//////////////////////// react router dom ///////
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter> */}
 {/* //////////////////////////////// context        */}
     <Context>
      <TestLogin/>   
      </Context>
   
    </>
  )
}

export default App
