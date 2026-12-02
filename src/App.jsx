import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Card from "./components/Card.jsx";
import Navbar from "./components/Navbar.jsx"
import Products from "./components/Products.jsx"
import {Routes, Route} from "react-router-dom";;
import './App.css';
import Home from "./components/Home.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='*' element={<Home />} />
        <Route path='/termekek' element={<Products />} />
      </Routes>
    </div>
  )
}

export default App
