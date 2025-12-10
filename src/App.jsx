import { Routes, Route, NavLink } from "react-router-dom"
import { Kosarak } from "./pages/Kosarak"
import { Termekek } from './pages/Termekek'
import { Termek } from "./pages/Termek"
import { UjTermek } from "./pages/UjTermek"

import './App.css'

export const App = () => {

  return (
    <>
    <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/">Frontend</NavLink>

    {/* Hamburger gomb */}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink to={'/Kosarak'} className={({isActive}) => 
            "nav-link" + (isActive ? "active" : "")}>
            <span className="nav-link">Cart</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={'/Termekek'} className={({isActive}) => 
            "nav-link" + (isActive ? "active" : "")}>
            <span className="nav-link">Products</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={'/UjTermek'} className={({isActive}) => 
            "nav-link" + (isActive ? "active" : "")}>
            <span className="nav-link">New product</span>
            </NavLink>
          </li>
        </ul>
      </div>
      </div>
    </nav>
      <h1>Frontend-feladat</h1>
      
        <Routes>
          <Route path="/Kosarak" element={<Kosarak />} />
          <Route path="/Termek/:id" element={<Termek />} />
          <Route path="/Termekek" element={<Termekek />} />
          <Route path="/Ujtermek" element={<UjTermek />} />
        </Routes>
    </>
  )
}

export default App
