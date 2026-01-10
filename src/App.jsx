import { Routes,Route } from "react-router-dom"
import Login from "./Pages/login"
import Cart from "./Pages/Cart"
import Checkout from "./Pages/Checkout"
import Navbar from "./components/Navbar"
import Home from "./Pages/Home"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/checkout" element={<Checkout/>} />
      </Routes>
    </>
  )
}

export default App
