// src/components/NavBar.tsx
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600 dark:text-white">
          Nirog Gyan
        </Link>
        <div>
          {/* You can optionally add nav items here */}
          {/* <Link to="/" className="text-sm text-gray-700 dark:text-gray-300 hover:underline">Home</Link> */}
        </div>
      </div>
    </nav>
  )
}

export default NavBar
