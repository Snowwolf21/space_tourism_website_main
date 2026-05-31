  import { Routes, Route } from "react-router-dom"
  import Header from "./assets/components/Header"
 import Home from "./pages/Home"
 import Destination from "./pages/Destination"
 import Crew from "./pages/Crew"
 import Technology from "./pages/Technology"
 import './App.css'

function App() {
 
  return (
    <div className="w-full h-screen overflow-hidden">
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destination" element={<Destination />} />
      <Route path="/crew" element={<Crew />} />
      <Route path="/technology" element={<Technology />} />
    </Routes>
    </div>
  )
}

export default App
