// // src/components/ThemeToggle.tsx
// import { useEffect, useState } from 'react'
// import { Sun, Moon } from 'lucide-react'

// const ThemeToggle = () => {
//   const [darkMode, setDarkMode] = useState(false)

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add('dark')
//     } else {
//       document.documentElement.classList.remove('dark')
//     }
//   }, [darkMode])

//   return (
//     <button
//       className="fixed top-4 right-4 z-50 bg-gray-200 dark:bg-gray-800 p-2 rounded-full shadow hover:scale-105 transition"
//       onClick={() => setDarkMode(!darkMode)}
//       title="Toggle Theme"
//     >
//       {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-blue-600" />}
//     </button>
//   )
// }

// export default ThemeToggle
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  // On mount, check system preference or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Apply theme on toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      title="Toggle Theme"
      aria-label="Toggle Dark/Light Theme"
      className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 border dark:border-gray-600 p-2 rounded-full shadow hover:scale-105 transition duration-300"
    >
      {darkMode ? (
        <Sun className="text-yellow-400" />
      ) : (
        <Moon className="text-blue-600" />
      )}
    </button>
  );
};

export default ThemeToggle;
