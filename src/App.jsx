import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Logo from './components/Logo'
import Footer from './components/Footer'
import toast, { Toaster } from 'react-hot-toast';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Toaster position="top-right" reverseOrder={false}
      />
      <Navbar />
      <Manager />
      <Logo />
      <Footer />
    </>
  )
}

export default App
