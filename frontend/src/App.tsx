// src/App.tsx
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import DoctorProfile from './pages/DoctorProfile'
// import BookAppointment from './pages/BookAppointment'

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50 text-gray-900">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/doctor/:id" element={<DoctorProfile />} />
//           <Route path="/book/:id" element={<BookAppointment />} />
//         </Routes>
//       </div>
//     </Router>
//   )
// }

// export default App

// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DoctorProfile from './pages/DoctorProfile'
import BookAppointment from './pages/BookAppointment'
import NavBar from './components/NavBar' // ✅ Add this line

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-black dark:text-white">
        <NavBar /> {/* ✅ Navbar at top */}
        <div className="pt-16 px-4"> {/* spacing for nav */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctor/:id" element={<DoctorProfile />} />
            <Route path="/book/:id" element={<BookAppointment />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
