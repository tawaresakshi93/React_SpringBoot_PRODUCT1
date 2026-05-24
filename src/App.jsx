import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ViewProduct from './Components/ViewProduct'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import Header from './Components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddProduct from './Components/AddProduct'
import Update from './Components/Update'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/addproduct' element={<AddProduct/>}></Route>
        <Route path='/viewproduct' element={<ViewProduct/>}></Route>
        <Route path='/update/:id' element={<Update/>}></Route>
      </Routes>
    </BrowserRouter>
  
    {/* <h1>Axios Library</h1>*/}
      
    </>
  )
}

export default App
