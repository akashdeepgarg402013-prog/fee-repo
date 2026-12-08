import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './index.css'
import {Updatedform} from './Updatedform.jsx'
const Home = lazy(() => import('./home.jsx'))
const StudentsApp = lazy(() => import('./StudentsApp.jsx'))
const Addform = lazy(() => import('./Addform.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <ToastContainer position="top-right" autoClose={2000} />
      <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student" element={<StudentsApp />} />
        <Route path="/add" element={<Addform />} />
        <Route path="/update/:id" element={<Updatedform />} />
        {/* <Route path="/update/:id" element={<StudentsApp />} /> */}
        <Route path="/logout" element={<Home />} />
      </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
)