
import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header'
import Whishlist from './pages/Whishlist'
import Footer from './components/Footer'
import Home from './pages/Home'
import View from './pages/View'
import Cart from './pages/Cart'

function App() {

  return (
    <>
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/whishlist' element={<Whishlist/>}/>
      <Route path='/view/:id' element={<View/>}/>
      {/* Requesting an invalid url redirect to home */}
      <Route path='/*' element={<Navigate to={'/'}/>}/>

    </Routes>
    <Footer/>  
    </>
  )
}

export default App
