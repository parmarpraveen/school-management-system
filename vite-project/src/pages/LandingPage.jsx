import React from 'react'
import { useNavigate } from 'react-router-dom'
function LandingPage() {
    const navigate = useNavigate()
  return (
    <div>
      <header className="text-center py-10 bg-blue-600 text-white">
        <h1 className="text-5xl font-bold">School Management System</h1>
        <p className="mt-4 text-xl">Your all-in-one solution for academic excellence</p>
      </header>
      <main className="flex flex-col items-center justify-center py-20">
        <section className="text-center mb-10">
          <h2 className="text-3xl font-semibold mb-4">Welcome!</h2>
          <p className="text-lg text-gray-700 max-w-2xl">
            Streamline your school operations, enhance communication, and empower students, teachers, and parents with our comprehensive management system.
          </p>
        </section>
        <section className="flex space-x-6">
          <button className="px-8 py-4 bg-green-500 text-white text-xl font-semibold rounded-lg shadow-md hover:bg-green-600 transition duration-300" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="px-8 py-4 bg-purple-500 text-white text-xl font-semibold rounded-lg shadow-md hover:bg-purple-600 transition duration-300" onClick={() => navigate('/register')}>
            Sign Up
          </button>
        </section>
      </main>
      <footer className="text-center py-6 bg-gray-800 text-white text-sm">
        <p>&copy; 2023 School Management System. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default LandingPage