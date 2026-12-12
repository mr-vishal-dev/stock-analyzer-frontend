import './App.css'
import Dashboard from './pages/dashboard.jsx'
import Detail from './pages/detail.jsx'
import Login from './pages/login.jsx'
import Signup from './pages/signup.jsx'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/signup') return <Signup />
  if (path === '/dashboard') return <Dashboard />
  if (path === '/detail') return <Detail />

  return <Login />
}

export default App
